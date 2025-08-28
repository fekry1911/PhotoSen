import cardStyle from "../../styles/cardStyle.module.css";

interface MainPageComponentsProps {
  image: string;
  text: string;
}

export default function MainPageComponents({
  image,
  text,
}: MainPageComponentsProps) {
  return (
    <div className={cardStyle.card}>
      <img className={cardStyle.image} src={image} alt="Description" />

      <div className={cardStyle.overlay}>
        <h2 className={cardStyle.title}>{text}</h2>
        <button className={cardStyle.button}>More Photos</button>
      </div>
    </div>
  );
}
