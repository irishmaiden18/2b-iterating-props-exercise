import Article from "./Article"

const ArticleList = ({articles}) => {
  return (
    <>
        <h2>Travel Locations</h2>
        <div className="article-list">
            {articles.map((article) => (
                <Article key={article.id} article={article} />
            ))}
        </div>
    </>
  )
}

export default ArticleList