window.watchSync = {

    loadVideo: function (url) {
        const v = document.getElementById("syncVideo");
        v.src = url;
    },

    getTime: function () {
        const v = document.getElementById("syncVideo");
        return v.currentTime.toString();
    },

    applyPlay: function (t) {
        const v = document.getElementById("syncVideo");
        v.currentTime = parseFloat(t);
        v.play();
    },

    applyPause: function (t) {
        const v = document.getElementById("syncVideo");
        v.currentTime = parseFloat(t);
        v.pause();
    },

    applySeek: function (t) {
        const v = document.getElementById("syncVideo");
        v.currentTime = parseFloat(t);
    }
};
