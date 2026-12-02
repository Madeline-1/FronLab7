import React from "react";

function changeColor(element) {
    if (element.style.backgroundColor === "blue") {
        element.style.backgroundColor = "lime";
        element.style.color = "black";
    } else {
        element.style.backgroundColor = "blue";
        element.style.color = "white";
    }
}

class Content extends React.Component {
    render() {
        return (
            <div>
                <p>Дата народження: 31.07.2007.
                Місце народження: Київ.</p>

                <p>Навчався у школі №281.
                Зараз навчаюся в КПІ.</p>

                <h3>Мої хобі</h3>
                <ul>
                    <li>Комп'ютерні ігри</li>
                    <li>Музика</li>
                    <li id="element8" onClick={function() {
                        changeColor(document.getElementById("element8"));
                    }}>Програмування</li>
                </ul>

                <h3 id="element9" onClick={function() {
                    changeColor(document.querySelector("#element9"));
                }}>Улюблені фільми</h3>

                <ol>
                    <li>Залаштунки</li>
                    <li>Maze runner</li>
                    <li>fnaf</li>
                </ol>

                <h3>Моє улюблене місто</h3>

                <p>Київ — моє улюблене місто.
                Тут багато парків, красивих будівель
                та цікавих місць.</p>
            </div>
        );
    }
}

export default Content;