import styles from './spa.module.css'
import Header from '../Header'
import PageContent from '../PageContent'

const Spa = () => {
  return (
    <>
      <Header
        pageType="spa"
        headertitle="Sauna and Hot Springs"
        subtitle="From warm outdoor springs to refreshing ice-cold dips. Discover our unique spa and find your moment of total stillness." />
      <PageContent
        title="Enjoy a dip in the pool"
        content="Enjoy our spa when booking an onvernight stay."
        image="spa.jpg" />
    </>
  )
}

export default Spa