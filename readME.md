# protoToTypescript
将proto文件 转成ts请求 


# 功能
将proto文件 转成ts请求 


### 文件目录介绍
src/api/proto  .proto文件目录  
src/api/js      指令生成的js文件目录  
src/api/type    生成的ts文件目录  
src/api/*.ts    api请求  
src/utils 请求

### 脚本介绍
npm run gen-ts-type   是根据proto文件生成js 文件  再根据js文件生成ts的声明  .d.ts  
npm run generate-api  根据.proto文件生成ts api请求  
npm run gen-js        是单个proto文件生成 js文件  
npm run gen-js2       是指定文件目录下所有proto生成对应的js文件 (批量)  
npm run gen-dts       根据单个js文件生成.d.ts  
npm run gen-dts2      根据对应js文件生成ts文件(批量)  

### 插件
protobufjs  
ts-protoc-gen  
ts-proto  
protobufjs-cli   以上四个插件是用来生成js文件和.d.ts文件的  

