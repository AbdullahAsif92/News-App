import React from "react";

const NewsItem = (props) => {
  let { title, description, imageUrl, newsUrl, author, date, source } = props;
  return (
    <div className="my-2">
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "right",
            position: "absolute",
            right: 0,
          }}
        >
          <span className="badge rounded bg-danger">{source}</span>
        </div>
        <img
          src={
            imageUrl
              ? imageUrl
              : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTcT0QGetG2uzAvnYBjODTUeGzqZjpcfsUUQ&s"
          }
          className="card-img-top"
          style={{
            height: '233px',
            objectFit: 'cover'
          }}
          alt="..."
        />
        <div className="card-body">
          <h5 
            className="card-title"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >{title}</h5>
          <p 
            className="card-text"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >{description}</p>
          <p className="card-text">
            <small 
              className="text-muted"
              style={{
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
            >
              By {author ? author : "Unkown"} on {new Date(date).toUTCString()}
            </small>
          </p>
          <a href={newsUrl} className="btn btn-sm btn-dark" target="_blank" rel="noreferrer">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;
