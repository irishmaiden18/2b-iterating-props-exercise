
const Article = ({article}) => {
  return (
    <>
        <h3>{article.title}</h3>
        {article.featured && <h4>-- Featured Post --</h4>}
        <img src={article.img} alt={article.alt} />
        <p>{article.body}</p>     
    </>
  )
}

export default Article