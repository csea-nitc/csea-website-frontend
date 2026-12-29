import React from 'react'
import styles from './EditionChip.module.css'

const EditionChip = ({number, onClick, isSelected, date, year}) => {
  return (
    <>
    <div className={`${styles.container} ${isSelected ? styles.selected : ''}`} onClick={onClick}>
      {/* the multiple spans are used to align stuff using the semi-colon */}
      <img src='/svgs/tag-triangle.svg' alt='triangle' />
      <span>Edition</span>
      <span>{number}</span>
      <span>:</span>
      <span>{year}</span>
    </div>
    <div className={`${styles.containerMobile} ${isSelected ? styles.selectedMobile : ''}`} onClick={onClick}>
      <span>{`Ed. ${number} (${year})`}</span>
    </div>
    </>
  )
}

export default EditionChip
