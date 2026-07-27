import "./Avatar.css";

function Avatar({ src, name }) {
  return (
    <div className="avatar">
      {src ? (
        <img src={src} alt={name} />
      ) : (
        <span>{name?.charAt(0)}</span>
      )}
    </div>
  );
}

export default Avatar;