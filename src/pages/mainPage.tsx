import Styles from "../styles/MainPageStyle.module.css";
import MainPageCopmonents from "../component/mainPageCopmonents/mainPageCopmonents";
export default function mainPage() {
  const componentsData = [
    {
      image:
        "https://plus.unsplash.com/premium_photo-1666976768089-e8a3b92303d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TmF0dXJlJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwwfHwwfHx8MA%3D%3D",
      text: "Nature",
    },
    {
      image:
        "https://plus.unsplash.com/premium_photo-1709142525022-8b3a1be704a7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Portrait",
    },
    {
      image:
        "https://plus.unsplash.com/premium_photo-1723611616400-d151b50a21d1?q=80&w=748&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "People",
    },
    {
      image:
        "https://images.unsplash.com/photo-1687545484271-fb679c585d0b?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Architecture",
    },
    {
      image:
        "https://images.unsplash.com/photo-1499190263783-18a53a561660?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QW5pbWFscyUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MHx8MHx8fDA%3D",
      text: "Animals",
    },

    {
      image:
        "https://images.unsplash.com/photo-1742757769923-db22cb3f0963?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFNwb3J0cyUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MHx8MHx8fDA%3D",
      text: "Sports",
    },
    {
      image:
        "https://images.unsplash.com/photo-1707055372597-9f0493385b9d?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      text: "Travel",
    },
  ];

  return (
    <>
      <div className={Styles.MainPageContainer}>
        {componentsData.map((component, index) => (
          <MainPageCopmonents
            key={index}
            image={component.image}
            text={component.text}
          />
        ))}
      </div>
    </>
  );
}
