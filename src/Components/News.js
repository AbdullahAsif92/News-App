import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner'
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalArticles, setTotalArticles] = useState(0);

  const updateNews = async () => {
    props.setProgressBar(10);

    const url = `https://gnews.io/api/v4/top-headlines?country=${props.country}&category=${props.category}&page=${page}&max=${props.pageSize}&apikey=${props.apiKey}`;

    setLoading(true);
    let data = await fetch(url);
    props.setProgressBar(40);

    let parsedData = await data.json();
    props.setProgressBar(70);

    setArticles(parsedData.articles || []);
    setTotalArticles(parsedData.totalArticles || 0);
    setLoading(false);

    props.setProgressBar(100);
  };

  useEffect(() => {
    document.title = `${props.category.toUpperCase()} - News App`;
    updateNews();
    // eslint-disable-next-line
  }, []);

  const fetchMoreData = async () => {
    const nextPage = page + 1;

    const url = `https://gnews.io/api/v4/top-headlines?country=${props.country}&category=${props.category}&page=${nextPage}&max=${props.pageSize}&apikey=${props.apiKey}`;

    setPage(nextPage);

    let data = await fetch(url);
    let parsedData = await data.json();

    setArticles(articles.concat(parsedData.articles || []));
    setTotalArticles(parsedData.totalArticles || totalArticles);
  };

  return (
    <>
      <h1 className='text-center' style={{ margin: '80px 0px 30px 0px' }}>
        News - Top {props.category.toUpperCase()} Headlines
      </h1>

      {loading && <Spinner />}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalArticles}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles.map((element) => (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title || ""}
                  description={element.description || ""}
                  imageUrl={element.image}
                  newsUrl={element.url}
                  date={element.publishedAt}
                  source={element.source?.name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

News.defaultProps = {
  country: 'us',
  pageSize: 9,
  category: 'general'
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string
};

export default News;
