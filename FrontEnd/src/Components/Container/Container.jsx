import {useState} from 'react'
import { Link } from 'react-router-dom'
import "../../assets/Style/Container.css"
import { RiUser3Fill } from "react-icons/ri";
import { FaRegHeart, FaHeart, FaSadTear, FaRegSadTear, FaHandHoldingHeart, FaRegComment } from "react-icons/fa";
import { LuHandHeart } from "react-icons/lu";
import { getTimeAgo } from '../../assets/Data/Data';

function Container({postId, username, timestamp, category, description, initialHeart, initialCare, initialSad, initialUserReaction, comments }) {
  const [heart, setHeart] = useState(initialHeart || 0)
  const [care, setCare] = useState(initialCare || 0)
  const [sad, setSad] = useState(initialSad || 0)
  const [activeReaction, setActiveReaction] = useState(initialUserReaction || null)
  
  const handleHeart = () => {
    if (activeReaction === 'heart') {
      setHeart(heart - 1)
      setActiveReaction(null)
    } else {
      if (activeReaction === 'care') {
        setCare(care - 1)
      } else if (activeReaction === 'sad') {
        setSad(sad - 1)
      }
      setHeart(heart + 1)
      setActiveReaction('heart')
    }
  }

  const handleCare = () => {
    if (activeReaction === 'care') {
      setCare(care - 1)
      setActiveReaction(null)
    } else {
      if (activeReaction === 'heart') {
        setHeart(heart - 1)
      } else if (activeReaction === 'sad') {
        setSad(sad - 1)
      }
      setCare(care + 1)
      setActiveReaction('care')
    }
  }

  const handleSad = () => {
    if (activeReaction === 'sad') {
      setSad(sad - 1)
      setActiveReaction(null)
    } else {
      if (activeReaction === 'heart') {
        setHeart(heart - 1)
      } else if (activeReaction === 'care') {
        setCare(care - 1)
      }
      setSad(sad + 1)
      setActiveReaction('sad')
    }
  }
  
  return (
    <div className="Div">
      <div>
        <div className='TopDiv'>
          <div className="TopLeft">
              <div className="Icon"><RiUser3Fill /></div>
          <div className="UserData">
            <p className='UserName'>{username} </p>
            <p className='Time'>{getTimeAgo(timestamp)}</p>
          </div>
          </div>
          <div className="CategoryDiv">{category}</div>
        </div>

        <div className="MiddleDiv">{description}</div>
        <div className="BottomDiv">
          <button onClick={handleHeart} className="reaction">
            {activeReaction === 'heart' ? (
              <>
                <FaHeart className='Icon' />
                <p>{heart}</p>
              </>
            ) : (
              <>
                <FaRegHeart  className='Icon' />
                <p>{heart}</p>
              </>
            )}
          </button>

          <button onClick={handleCare} className="reaction">
            {activeReaction === 'care' ? (
              <>
                <FaHandHoldingHeart  className='Icon' />
                <p>{care}</p>
              </>
            ) : (
              <>
                <LuHandHeart   className='Icon'/> 
                <p>{care}</p>
              </>
            )}
          </button>

          <button onClick={handleSad} className="reaction">
            {activeReaction === 'sad' ?  (
              <>
                <FaSadTear  className='Icon' />
                <p>{sad}</p>
              </>
            ) : (
              <>
                <FaRegSadTear  className='Icon'/> 
                <p>{sad}</p>
              </>
            )}
          </button>

          <Link to={`/stories/${postId}/comments`} className="reaction comments">
            <FaRegComment className='Icon' />
            <p>{comments?.length || 0}</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Container