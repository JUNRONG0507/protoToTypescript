
import protobuf from 'protobufjs'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 配置目录路径
const PROTO_DIR = path.resolve(__dirname, '../src/api/proto')
const OUTPUT_DIR = path.resolve(__dirname, '../src/api')

// 确保输出目录存在
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })
}

/**
 * 遍历 src/proto 目录下所有 .proto 文件
 */
function traverseProtoFiles() {
  const protoFiles = fs
    .readdirSync(PROTO_DIR)
    .filter(file => path.extname(file) === '.proto')
    .map(file => path.join(PROTO_DIR, file))

  if (protoFiles.length === 0) {
    console.warn('未找到任何 .proto 文件')
    return
  }

  protoFiles.forEach(filePath => processProtoFile(filePath))
}

/**
 * 处理单个 proto 文件，加载并生成 API 代码
 */
async function processProtoFile(filePath) {
  try {
    const root = new protobuf.Root()

    // 关键修复：重写 Root 实例的 resolvePath 方法
    root.resolvePath = function (origin, target) {
      console.log(`解析导入: ${target} (来自: ${origin})`)

      // 处理 google/api 前缀的导入
      if (target.startsWith('google/')) {
        const googleApiPath = path.join(__dirname, '../node_modules/google-proto-files', target)
        if (fs.existsSync(googleApiPath)) {
          return googleApiPath // 返回 node_modules 中的正确路径
        }

        throw new Error(`google-proto-files 缺失: ${target}`)
      }

      // 处理 validate 前缀的导入
      if (target.startsWith('validate/')) {
        const normalizedTarget = target.replace(/^validate\//, '')
        const validatePath = path.join(__dirname, '../node_modules/protoc-gen-validate/src/proto', normalizedTarget)
        if (fs.existsSync(validatePath)) {
          return validatePath
        }
        throw new Error(`protoc-gen-validate 缺失: ${target}`)
      }

      // 默认解析逻辑（使用 paths 配置）
      return protobuf.Root.prototype.resolvePath.call(this, origin, target)
    }

    // 恢复 paths 配置并确保正确顺序
    await root.load(filePath, {
      paths: [
        path.join(__dirname, '../node_modules/google-proto-files'),
        path.join(__dirname, '../node_modules/protoc-gen-validate/validate'),
        path.join(__dirname, '../node_modules/protobufjs/dist/protobuf'),
        PROTO_DIR, // 本地目录放在最后，避免覆盖标准库
      ],
    })

    generateApiCode(root, filePath)
    console.log(`✅ 成功处理 ${path.basename(filePath)}`)
  } catch (error) {
    console.error(`❌ 处理 ${path.basename(filePath)} 失败:`, error.message)
  }
}
/**
 * 生成 TypeScript API 请求代码
 */
function generateApiCode(root, filePath) {
  const fileName = path.basename(filePath, '.proto')
  const outputPath = path.join(OUTPUT_DIR, `${fileName}.ts`)
  let services = {}

  // 递归收集所有命名空间中的服务（修复核心）
  const collectServices = namespace => {
    // 1. 收集当前命名空间直接定义的服务（兼容旧逻辑）
    if (namespace.services) {
      services = { ...services, ...namespace.services }
    }

    // 2. 遍历嵌套对象，显式识别 Service 实例
    if (namespace.nested) {
      Object.values(namespace.nested).forEach(nested => {
        // 若嵌套对象是 Service 实例，直接添加
        if (nested instanceof protobuf.Service) {
          services[nested.name] = nested
        }
        // 若嵌套对象是 Namespace，递归收集
        else if (nested instanceof protobuf.Namespace) {
          const nestedServices = collectServices(nested)
          services = { ...services, ...nestedServices }
        }
      })
    }
  }
  // 获取所有命名空间中的服务（包括嵌套）
  collectServices(root)

  // 检查是否存在 service 定义
  if (Object.keys(services).length === 0) {
    console.warn(`⚠️ ${fileName}.proto 中未定义任何 service，跳过生成`)
    return
  }

  // ===== 新增：将服务名称首字母大写 =====
  const serviceNames = Object.keys(services).map(name => pascalCase(name))
  // 生成代码头部（修复：动态导入服务名称）
  let code = `import { request }  from '../utils/request';\n`
  // 替换固定的 "account" 为动态服务名称
  code += `import { ${serviceNames.join(', ')} } from './type/${fileName}';\n\n`
  // 遍历所有 service
  Object.values(services).forEach(service => {
    code += `// ${service.comment || service.name} 服务 API\n`
    // 遍历 service 下的所有 RPC 方法
    service.methodsArray.forEach(method => {
      // 提取 google.api.http 选项
      const httpPath = method.options['(google.api.http).post'] // 获取路径
      const httpMethod = method.options['(google.api.http).method'] || 'post' // 获取方法（默认 POST）

      // 检查 HTTP 配置是否完整
      if (!httpPath) {
        console.warn(`⚠️ 跳过未配置 HTTP 选项的方法: ${method.name}`)
        return
      }

      // 解析 HTTP 配置（默认 POST 方法）
      const requestType = method.requestType
      const responseType = method.responseType
      const functionName = standardCamelCase(method.name)
      const serviceName = pascalCase(service.name)

            // 返回数据有data属性和没data属性处理
      const responseTypeTag = responseType == 'ResultReply' ? `I${responseType}` : `${responseType}.IData`

      // 生成 API 请求函数
      code += `/**
 * ${method.comment || method.name}
 * @param data 请求参数 (${requestType})
 * @returns 响应结果 (${responseTypeTag})
 */
export function ${functionName}(data: ${serviceName}.v1.I${requestType}): Promise<${serviceName}.v1.${responseTypeTag}> {
  return request<${serviceName}.v1.${responseTypeTag}>({
    url: '${httpPath}',
    method: '${httpMethod}',
    data: data
  });
}\n\n`
    })
  })
  console.log(outputPath)
  // 写入生成的代码到文件
  fs.writeFileSync(outputPath, code)
  console.log(`📝 API 代码已生成: ${outputPath}`)
}

/**
 * 驼峰命名转换（首字母小写，不含下划线）
 */
function standardCamelCase(str) {
  return str.charAt(0).toLowerCase() + str.slice(1)
}

/**
 * 首字母大写转换（PascalCase）
 */
function pascalCase(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
// 启动处理流程
traverseProtoFiles()
