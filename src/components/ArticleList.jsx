import Article from "./Article"

const ArticleList = ({articles}) => {
  return (
    <>
        <h2>Travel Locations</h2>
        {articles.map((article) => (
            <div key={article.id}>
                <Article article={article} />
            </div>
        ))}
    </>
  )
}

export default ArticleList