import logo from './logo.svg';
import './App.css';
import React, { Component } from 'react'

import fetch from 'cross-fetch';
import axios from 'axios';



export class App extends Component {
  
   posted = false;

componentDidMount() {
  if (this.posted) return;
  this.posted = true;

  axios.put("http://localhost:3001/dishes", {
    id: 0,
    name: "New Dish",
    cuisine: "New Country",
    price: 9.99,
    vegetarian: true
  })
  .then(res => console.log(res.data))
  .catch(err => console.error(err));
}

  render() {
    return (
      <div>

      </div>
    )
  }
}

export default App;