window.watchTogether = {
    start: async function (room) {
        const connection = new signalR.HubConnectionBuilder()
            .withUrl("/watchHub")
            .withAutomaticReconnect()
            .build();

        await connection.start();
        await connection.invoke("JoinRoom", room);

        const video = document.getElementById("video");

        let remote = false;

        video.addEventListener("play", () => {
            if (!remote)
                connection.invoke("SendState", room, "play", video.currentTime);
        });

        video.addEventListener("pause", () => {
            if (!remote)
                connection.invoke("SendState", room, "pause", video.currentTime);
        });

        video.addEventListener("seeked", () => {
            if (!remote)
                connection.invoke("SendState", room, "seek", video.currentTime);
        });

        connection.on("ReceiveState", (action, time) => {
            remote = true;

            if (action === "play") {
                video.currentTime = time;
                video.play();
            }
            if (action === "pause") {
                video.currentTime = time;
                video.pause();
            }
            if (action === "seek") {
                video.currentTime = time;
            }

            setTimeout(() => remote = false, 200);
        });

        connection.on("ReceiveUrl", (url) => {
            video.src = url;
            video.load();
            video.play();
        });
    },

    shareUrl: async function (room, url) {
        const connection = new signalR.HubConnectionBuilder()
            .withUrl("/watchHub")
            .build();
        await connection.start();
        connection.invoke("ShareUrl", room, url);
    }
};
