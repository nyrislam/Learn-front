import React from "react";
import { newsPost } from "../newsPost";

const News = ({ post, number }) => {
  return (
    <div className="News">
      <div className="NewsPost">
        <h4>{number}: {post.title}</h4>
        <p>{post.body}</p>
      </div>
      <button className="NewsPostBtn">Remove</button>
    </div>
  );
};

export default News;
