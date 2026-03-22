import styles from './pagecontent.module.css'
import { getImageUrl } from '../../utils/functions.js'

const PageContent = ({ title, content, image }) => {
  return (
    <div className={styles.pageContent}>
      <div className={styles.title}>{title}</div>
      <div className={styles.content}>
        {image && <img src={getImageUrl(image)} height="500px" width="auto" />}
        {content}
      </div>
    </div>
  )
}

export default PageContent