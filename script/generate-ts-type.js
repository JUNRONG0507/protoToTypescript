#!/usr/bin/env node
import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'
import { argv } from 'process'

// 设置默认路径和模块类型
let config = {
  protoDir: path.resolve('src', 'api', 'proto'),
  jsOutputDir: path.resolve('src', 'api', 'js'),
  tsOutputDir: path.resolve('src', 'api', 'type'),
  googleApiDir: path.resolve('node_modules', 'google-proto-files', 'google', 'api'),
  moduleType: 'es', // 默认生成ES模块
}

// 解析命令行参数
function parseArgs() {
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i]
    switch (arg) {
      case '--proto-dir':
        config.protoDir = path.resolve(argv[++i])
        break
      case '--js-out':
        config.jsOutputDir = path.resolve(argv[++i])
        break
      case '--ts-out':
        config.tsOutputDir = path.resolve(argv[++i])
        break
      case '--google-api-dir':
        config.googleApiDir = path.resolve(argv[++i])
        break
      case '--module-type':
        config.moduleType = argv[++i]
        break
      default:
        console.warn(`未知参数: ${arg}`)
    }
  }
}

// 创建目录（如果不存在）
function ensureDirExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    console.log(`创建目录: ${dirPath}`)
    fs.mkdirSync(dirPath, { recursive: true })
  }
}

// 执行命令并处理错误
function executeCommand(command, description) {
  try {
    console.log(`${description}: ${command}`)
    execSync(command, { stdio: 'inherit' })
    return true
  } catch (error) {
    console.error(`执行失败[${description}]: ${error.message}`)
    return false
  }
}

// 将CommonJS语法转换为ES模块语法
function convertToEsModuleSyntax(tsFilePath) {
  try {
    console.log(`将 ${path.basename(tsFilePath)} 转换为ES模块语法...`)
    let content = fs.readFileSync(tsFilePath, 'utf8')

    // 替换 require 导入为 import
    content = content.replace(
      /\/\*\*\s*\@generated\s*\*\/\s*\/\/ tslint:disable\s*require\("protobufjs\/minimal"\);/g,
      '/** @generated */\n// tslint:disable\nimport * as $protobuf from "protobufjs/minimal";'
    )

    // 替换 TypeScript 特有的 import-require 语法为 ES import 语法
    content = content.replace(/import (\w+) = require\("([^"]+)"\);/g, 'import $1 from "$2";')

    // 替换 module.exports 为 export {}
    content = content.replace(/module\.exports\s*=\s*\{([^}]*)\};?/g, 'export {$1};')

    // 替换 exports.XXX = 为 export const XXX = 或 export interface XXX = 等
    content = content.replace(/exports\.([\w$.]+)\s*=\s*/g, (match, name) => {
      // 检查后面是否是 interface 或 namespace 声明
      const nextChar = match.charAt(match.length)
      if (nextChar.includes('interface') || nextChar.includes('namespace')) {
        return '' // 这些已经在替换exports.XXX=时处理
      }
      return `export const ${name} = `
    })

    fs.writeFileSync(tsFilePath, content, 'utf8')
    console.log(`已转换 ${path.basename(tsFilePath)} 为ES模块语法`)
    return true
  } catch (error) {
    console.error(`转换ES模块语法失败 [${path.basename(tsFilePath)}]: ${error.message}`)
    return false
  }
}
// 生成JavaScript文件
function generateJsFiles() {
  console.log(`开始生成${config.moduleType.toUpperCase()}模块格式的JavaScript文件...`)

  // 读取proto目录中的所有.proto文件
  const protoFiles = fs
    .readdirSync(config.protoDir)
    .filter(file => file.endsWith('.proto'))
    .map(file => path.join(config.protoDir, file))

  if (protoFiles.length === 0) {
    console.log(`警告: 在目录 ${config.protoDir} 中未找到.proto文件`)
    return true
  }

  for (const protoFile of protoFiles) {
    const fileName = path.basename(protoFile, '.proto')
    const jsOutputPath = path.join(config.jsOutputDir, `${fileName}.js`)

    // 根据模块类型选择输出格式
    const wrapType = config.moduleType === 'es' ? 'es6' : 'commonjs'

    // 使用--keep-case保持原始字段命名格式
    const command = `npx pbjs --keep-case -t static-module -w ${wrapType} -o "${jsOutputPath}" -I "${config.protoDir}" -I "${config.googleApiDir}" "${protoFile}"`

    if (!executeCommand(command, `处理 ${fileName}.proto`)) {
      return false
    }
  }

  return true
}

// 生成TypeScript类型定义并修改命名空间
function generateTsFiles() {
  console.log('开始生成TypeScript类型定义文件...')

  // 读取js目录中的所有.js文件
  const jsFiles = fs
    .readdirSync(config.jsOutputDir)
    .filter(file => file.endsWith('.js'))
    .map(file => path.join(config.jsOutputDir, file))

  if (jsFiles.length === 0) {
    console.log(`警告: 在目录 ${config.jsOutputDir} 中未找到.js文件`)
    return true
  }

  for (const jsFile of jsFiles) {
    const fileName = path.basename(jsFile, '.js')
    const tsOutputPath = path.join(config.tsOutputDir, `${fileName}.d.ts`)

    // 生成类型定义
    const pbtsCommand = `npx pbts -o "${tsOutputPath}" "${jsFile}"`
    if (!executeCommand(pbtsCommand, `生成 ${fileName}.d.ts`)) {
      return false
    }

    // 修改命名空间首字母为大写
    try {
      const upperName = fileName.charAt(0).toUpperCase() + fileName.slice(1)
      let content = fs.readFileSync(tsOutputPath, 'utf8')
      const regex = new RegExp(`export namespace ${fileName} {`, 'g')
      content = content.replace(regex, `export namespace ${upperName} {`)
      fs.writeFileSync(tsOutputPath, content, 'utf8')
      console.log(`已修改命名空间: ${fileName} -> ${upperName}`)
    } catch (error) {
      console.error(`修改命名空间失败 [${fileName}]: ${error.message}`)
      return false
    }

    // 如果是ES模块类型，转换TypeScript文件中的require语法为import
    if (config.moduleType === 'es') {
      if (!convertToEsModuleSyntax(tsOutputPath)) {
        return false
      }
    }
  }

  return true
}

// 主函数
function main() {
  parseArgs()

  console.log('使用的配置:')
  console.log(`- Proto文件目录: ${config.protoDir}`)
  console.log(`- JavaScript输出目录: ${config.jsOutputDir}`)
  console.log(`- TypeScript输出目录: ${config.tsOutputDir}`)
  console.log(`- Google API目录: ${config.googleApiDir}`)
  console.log(`- 模块类型: ${config.moduleType}`)

  // 确保输出目录存在
  ensureDirExists(config.jsOutputDir)
  ensureDirExists(config.tsOutputDir)

  // 执行生成流程
  if (generateJsFiles() && generateTsFiles()) {
    console.log('\n生成完成！')
    process.exit(0)
  } else {
    console.error('\n生成过程中出现错误！')
    process.exit(1)
  }
}

// 执行主函数
main()
