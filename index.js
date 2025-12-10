//imports

const logEvents = require("./logEvents");
const EventEmitter = require("events");

//defines a class for the emitter
class TheEmitter extends EventEmitter{};

//creates a new instance of the TheEmitter class
const emitter = new TheEmitter();

emitter.on("log", (msg) => logEvents(msg));

setTimeout(() =>
{
    //Emit the log signal
    emitter.emit("log", "Something changed!")
},2000)