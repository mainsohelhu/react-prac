import "./image.css"

const Image = (props) => {
  return (
    <div className="img">
        <img src={props.img} alt="" />
    </div>
  )
}

export default Image
