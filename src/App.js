import logo from './logo.svg';
import './App.css';
import React, { Component } from 'react'

import fetch from 'cross-fetch';
import axios from 'axios';


export class App extends Component {
  componentDidMount(){
    // fetch('https://jsonplaceholder.typicode.com/posts')
    // .then(response => response.json())
    // .then(data => console.log(data))
    axios.get('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.data)
    .then(data => console.log(data))
  
  }
  render() {
    return (
      <div>

      </div>
    )
  }
}

export default App;