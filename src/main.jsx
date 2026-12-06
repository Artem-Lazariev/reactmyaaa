import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

let favoriteSite = {
    name: "Google",
    url: "https://www.google.com/"
}
let n1 = 1
let n2 = 1
function ColorList() {
    const colors = ["Червоний", "Синій", "Зелений"];

    return (
        <ul>
            {colors.map((color, index) => (
                <li key={index}>{color}</li>
            ))}
        </ul>
    );
}
//
function RenderApp({ name, text }) {
    return (<>
        <h1>{name}</h1>
        <p>{text}</p>
        <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0uUi86YqEaaOQVPARih_cjTnbOyKFKCDzU0wEuNQ502aoI6UMtTWfmGw&s=10"
            alt="kiteen"
        />
        <p>{favoriteSite.name}</p>
        <a href={favoriteSite.url}>
            {favoriteSite.name}
        </a>
        <p>{n1+n2}</p>
        <ColorList />
    </>)
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RenderApp name={"test"} text={"myaaa"} />
    </StrictMode>,
)