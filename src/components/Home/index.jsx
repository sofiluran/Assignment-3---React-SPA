import styles from './home.module.css'
import Header from '../Header'
import PageContent from '../PageContent'

const Home = () => {
  return (
    <>
      <Header
        pageType="home"
        headertitle="Kransen Spa & Hotel"
        subtitle="An oasis in Midsommarkransen where tradition meets design. Shape your stay exactly as you wish." />
      <PageContent
        title="What to do:"
        content="Book a room, relax in our spa, or enjoy a cocktail in our lovely bar."
        image="bar.webp" />
    </>
  )
}

export default Home