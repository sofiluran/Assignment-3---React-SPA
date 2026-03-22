import styles from './rooms.module.css'
import Header from '../Header'
import PageContent from '../PageContent'
import { rooms } from '../../data/pages.js'
import { getImageUrl } from '../../utils/functions.js'

const Rooms = () => {
  return (
    <>
      <Header
        pageType="rooms"
        headertitle="Elegant Spaces for Rest"
        subtitle="Minimalist drama and harmonious design with breathtaking views. Tuck yourself in and let nature be your companion." />
      <PageContent
        title="Book a Room"
        content="Choose between our standard and luxury rooms:" />
      <div className={styles.rooms}>
        {rooms.map((room, index) => <div key={index}>
          <h4>{room.title}</h4>
          <img src={getImageUrl(room.image)} />
          <p>{room.description}</p>
          <button>Book this room</button>
        </div>
        )}
      </div >
    </>
  )
}

export default Rooms