import React from "react";
import Header from "./Header";
import Content from "./Content";
import Image from "./Image";
import GoodsCard from "./GoodsCard";
import "./style.css";

function App() {
    return (
        <div>
            <Header />
            <Content />
            <Image />

            <hr />
            <h2>Галерея товарів</h2>

            <div className="gallery">
                <GoodsCard name="Яблуко" price="15" image="apple.png" />
                <GoodsCard name="Груша" price="20" image="pear.png" />
                <GoodsCard name="Банан" price="25" image="banana.png" />
                <GoodsCard name="Виноград" price="60" image="grape.png" />
                <GoodsCard name="Апельсин" price="30" image="orange.png" />
                <GoodsCard name="Персик" price="40" image="peach.png" />
            </div>
        </div>
    );
}

export default App;