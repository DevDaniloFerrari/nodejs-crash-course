import { EventEmitter } from "events";

const myEmitter = new EventEmitter();

function greetHandler(name) {
  console.log("Hello World " + name);
}

function goodbyeHandler(name) {
  console.log("Goodbye World" + name);
}

// Register event listeners
myEmitter.on("greet", greetHandler);
myEmitter.on("goodbye", goodbyeHandler);

// Emit events
myEmitter.emit('greet', 'Danilo')
myEmitter.emit('goodbye', 'Danilo')

// Error handling
myEmitter.on('error', (err) => {
  console.log('An Error Occorured: ', err)
})

myEmitter.emit('error', new Error('Something went wrong'))