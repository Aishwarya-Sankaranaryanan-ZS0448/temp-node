const names= require('./name')
const sayHi = require('./utils')
const data= require('./alternativeitem')
require ('./mindGrenade')
console.log(names);
console.log(data)
sayHi(names.aish)
sayHi(names.ram)


//OS MODULES

const os = require('os')

// info about the user
const user = os.userInfo()

// method returns the system uptime in second
console.log(`The System Uptime is ${os.uptime()} seconds`)

const currentOS={
    name:os.type(),
    release:os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}

console.log(currentOS)

// PATH 
const path =require('path')
console.log(path.sep)

const filePath = path.join('/content','subfolder','test.txt')
console.log(filePath)

const base= path.basename(filePath)
console.log(base)

const absolute= path.resolve(__dirname,'content','subfolder','test.txt')
console.log(absolute)

//FS SYNC
const { readFileSync, writeFileSync } = require('fs')

const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt', 'utf8')

console.log(first, second)

writeFileSync('./content/result-sync.txt', `Here is the result: ${first},${second}`, {flag:'a'})

//FS ASYNC
const { readFile, writeFile } = require('fs')

readFile('./content/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
  const second= result
  writeFile('./content/result-async.txt',`Here is the file writing one: ${second}`,(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    console.log(result)
  })
})

