window.watchSync = {
    getTime: function () {
        const vid = document.getElementById("syncVideo");
        return vid ? vid.currentTime.toString() : "0";
    },

    setTime: function (time) {
        const vid = document.getElementById("syncVideo");
        if (vid) vid.currentTime = parseFloat(time);
    },

    forcePlay: function () {
        const vid = document.getElementById("syncVideo");
        if (vid) vid.play();
    },

    forcePause: function () {
        const vid = document.getElementById("syncVideo");
        if (vid) vid.pause();
    }
};
