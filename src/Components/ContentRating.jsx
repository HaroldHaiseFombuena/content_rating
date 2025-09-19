
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      like:0,
      dislike:0,
      handleLike: () => {
        this.setState((prevState) =>(
          { like: prevState.like + 1}
        ));
      },
      handleDislike: () => {
        this.setState((prevState) =>(
          { dislike: prevState.dislike + 1 

          }));
      },
    };
  }
  render() {
    return (
     <>
     <div className="content-rating">
      <p>
        react is a popular JavaScript library for building user interfaces. 
        It was developed by Facebook and is widely used for creating single-page applications and mobile applications.
         React allows developers to create reusable UI components, manage the state of their applications efficiently,
          and build complex user interfaces with ease.
      </p>
          <div className='rating-button'>
          <button className='like-button' onClick={this.state.handleLike}>
            Like  {this.state.like}
          </button>
          <button className='dislike-button' onClick={this.state.handleDislike}>
            Dislike {this.state.dislike}
          </button>
       </div>
       </div>
        
     </>
    );
  }
}

export default ContentRating;
