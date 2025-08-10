// require('./3-module')


// const greet=require('./4-module2')


// greet.sayhi("rithik")
// greet.saybye("patel")
const os=require('os')
const user=os.userInfo()
console.log(user)

const currentos={
    name:os.type(),
    release:os.release(),
totalMem:os.totalmem(),
freeMem:os.freemem()
   

}
console.log(currentos)