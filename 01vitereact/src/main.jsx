import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

function MyApp() {
  return (
    <div>
      <h1>My Custom App !</h1>
    </div>
  )
}

/*const reactElement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank',
    },
    children: 'Click to visit Google'
}  
// call reactElement below to render it but it will not work
*/

const anotherElement = (
  <a href="https://www.google.com" target="_blank">
    Visit Google
  </a>
)  // calling anotherElement method in the render method will work now

// So is there anyway we can run reactElement? Yes, we can use React.createElement
const reactElement = React.createElement(
  'a',
  { href: 'https://www.google.com', target: '_blank' },
  'Click to visit Google'
)

ReactDOM.createRoot(document.getElementById('root')).render(
  
    <App />
  
)