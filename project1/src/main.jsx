import { Children, createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

function MyApp() {
    return (
        <h1>This is an in file App function </h1>
    )
}

// //backend Working of React

// //Step3. The transpiled js then gets injected into the real DOM by the method of Reconciliation by comparing the latest VDOM to the previously rendered VDOM.
// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank',
//         title: 'Hello world',
// //        style: 'color: black; text-decoration: none'
//     },
//     children: 'Click me to visit google'
// }

// //Step2. The build tool then passes the jsx code as arguments in function React.createElement that outputs the code as       javascript object
// const reactElement = React.createElement(
//   'a',
//   {
//     href: 'https://google.com',
//     target: '_blank',
//     title: 'Hello world',
//     // style: 'color: black; text-decoration: none',
//   },
//   'Click me to visit google'
// )

// //Step1. We write jsx
// const anotherElement = (
//   <a href="https://google.com" target='_blank' title='Hello World'>
//     Click me to visit google
//   </a>
// )

// //Step4. Finally, React DOM translates the JS objects into HTML DOM Nodes like document.createElement('h1') by using createRoot().render()
createRoot(document.getElementById('root')).render(
    // reactElement
    <App />
)
