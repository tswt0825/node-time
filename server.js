//imports
import logEvents from "./logEvents.js";
import EventEmitter from "events";

import http from "http";
import path from "path";
import fs, { promises as fsPromises } from "fs";
//path fs

//defines a class for the emitter
class TheEmitter extends EventEmitter {}

//creates a new instance of the TheEmitter class
const emitter = new TheEmitter();

emitter.on("log", (msg) => logEvents(msg));

emitter.emit("log", "something changed");

const PORT = process.env.PORT;


const server = 