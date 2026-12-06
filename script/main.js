// trigger to play music in the background with sweetalert
window.addEventListener('load', () => {
    Swal.fire({
        title: 'Nghe một chút nhạc nha?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes',
        cancelButtonText: 'No',
    }).then((result) => {
        if (result.isConfirmed) {
            document.querySelector('.song').play();
            animationTimeline();
        } else {
            animationTimeline();
        }
    });
});


// animation timeline
const animationTimeline = () => {
    // split chars that needs to be animated individually
    const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
    const hbd = document.getElementsByClassName("wish-hbd")[0];

    // split by character (emoji-safe); wish title is grouped by word so it wraps cleanly on phones
    textBoxChars.innerHTML = Array.from(textBoxChars.textContent.trim())
        .map(c => `<span>${c}</span>`)
        .join("");

    hbd.innerHTML = hbd.textContent.trim().split(/\s+/)
        .map(w => `<span class="word">${Array.from(w).map(c => `<span class="ch">${c}</span>`).join("")}</span>`)
        .join(" ");

    const ideaTextTrans = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
    }

    const ideaTextTransLeave = {
        opacity: 0,
        y: 20,
        rotationY: 5,
        skewX: "-15deg"
    }

    // timeline
    const tl = new TimelineMax();

    tl.to(".container", 0.6, {
        visibility: "visible"
    })
    .from(".one", 0.7, {
        opacity: 0,
        y: 10
    })
    .from(".two", 0.4, {
        opacity: 0,
        y: 10
    })
    .to(".one",
        0.7,
        {
            opacity: 0,
            y: 10
        },
    "+=3.5")
    .to(".two",
        0.7,
        {
            opacity: 0,
            y: 10
        },
    "-=1")
    .from(".three", 0.7, {
        opacity: 0,
        y: 10
    })
    .to(".three",
        0.7,
        {
            opacity: 0,
            y: 10
        },
    "+=3")
    .from(".four", 0.7, {
        scale: 0.2,
        opacity: 0,
    })
    .from(".fake-btn", 0.3, {
        scale: 0.2,
        opacity: 0,
    })
    .staggerTo(
        ".hbd-chatbox span",
        1.5, {
            visibility: "visible",
        },
        0.05
    )
    .to(".fake-btn", 0.1, {
        backgroundColor: "rgb(127, 206, 248)",
    },
    "+=4")
    .to(
        ".four",
        0.5, {
            scale: 0.2,
            opacity: 0,
            y: -150
        },
    "+=1")
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, {
        scale: 1.2,
        x: 10,
        backgroundColor: "rgb(21, 161, 237)",
        color: "#fff",
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=2.5")
    .from(
        ".idea-5",
        0.7, {
            rotationX: 15,
            rotationZ: -10,
            skewY: "-5deg",
            y: 50,
            z: 10,
            opacity: 0,
        },
        "+=1.5"
    )
    .to(
        ".idea-5 span",
        0.7, {
            rotation: 360,
            x: 8,
        },
        "+=1.4"
    )
    .to(
        ".idea-5",
        0.7, {
            scale: 0.2,
            opacity: 0,
        },
        "+=2"
    )
    .staggerFrom(
        ".idea-6 span",
        0.8, {
            scale: 3,
            opacity: 0,
            rotation: 15,
            ease: Expo.easeOut,
        },
        0.2
    )
    .staggerTo(
        ".idea-6 span",
        0.8, {
            scale: 3,
            opacity: 0,
            rotation: -15,
            ease: Expo.easeOut,
        },
        0.2,
        "+=1.5"
    )
    .from(".profile-picture", 3, {
        opacity: 0,
        scale: 0.92,
        filter: "blur(12px)",
        ease: "power1.inOut",
    })
    .staggerFrom(
        ".wish-hbd .ch",
        1.2, {
            opacity: 0,
            y: 8,
            ease: "power1.out",
        },
        0.07,
        "+=0.3"
    )
    .from(
        ".wish h5",
        2, {
            opacity: 0,
            y: 10,
            ease: "power1.out",
        },
        "-=0.5"
    )
    .to({}, {}, "+=5")
    .to(".six", 2.5, {
        opacity: 0,
        ease: "power1.inOut",
    })
    .staggerFrom(".nine p", 2, {
        opacity: 0,
        y: 10,
        ease: "power1.out",
    }, 1.8)
    .to(
        ".last-smile",
        2, {
            scale: 1.25,
            repeat: 3,
            yoyo: true,
            ease: "sine.inOut",
        },
        "+=0.5"
    );

    // Restart Animation on click
    const replyBtn = document.getElementById("replay");
    replyBtn.addEventListener("click", () => {
        tl.restart();
    });
}

// Floating hearts
(() => {
    const box = document.getElementById('hearts');
    const icons = ['❤️', '💖', '💕', '💗', '💓', '💘'];
    setInterval(() => {
        const h = document.createElement('span');
        h.className = 'heart';
        h.textContent = icons[Math.floor(Math.random() * icons.length)];
        h.style.left = Math.random() * 100 + 'vw';
        h.style.fontSize = 14 + Math.random() * 26 + 'px';
        const dur = 9 + Math.random() * 6;
        h.style.animationDuration = dur + 's';
        box.appendChild(h);
        setTimeout(() => h.remove(), dur * 1000);
    }, 900);
})();
