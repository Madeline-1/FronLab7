import React from "react";

function Image() {
    function picture(width) {
        return '<img src="kyiv.png" alt="Місто Київ" width="' + width + '">';
    }

    function addImage() {
        document.getElementById("extra").innerHTML += picture(400);
    }

    function changeSize(size) {
        let images = document.querySelectorAll("#images img");
        let img = images[images.length - 1];

        if (img && img.width + size >= 100) {
            img.width += size;
        }
    }

    function deleteImage() {
        let images = document.querySelectorAll("#extra img");
        let html = "";

        if (images.length === 0) {
            document.getElementById("original").innerHTML = "";
        } else {
            for (let i = 0; i < images.length - 1; i++) {
                html += picture(images[i].width);
            }

            document.getElementById("extra").innerHTML = html;
        }
    }

    return (
        <div>
            <div id="images">
                <div id="original">
                    <a href="https://kyivcity.gov.ua/">
                        <img src="kyiv.png" alt="Місто Київ" width="400" />
                    </a>
                </div>
                <div id="extra"></div>
            </div>

            <button onClick={addImage}>Додати</button>
            <button onClick={function() {
                changeSize(50);
            }}>Збільшити</button>
            <button onClick={function() {
                changeSize(-50);
            }}>Зменшити</button>
            <button onClick={deleteImage}>Видалити</button>
        </div>
    );
}

export default Image;