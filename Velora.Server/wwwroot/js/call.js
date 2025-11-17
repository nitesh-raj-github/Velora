window.callJS = {

    pc: null,
    localStream: null,

    async startCall() {
        await this.setupConnection();

        const offer = await this.pc.createOffer();
        await this.pc.setLocalDescription(offer);

        DotNet.invokeMethodAsync("Velora.Server", "SendOffer", JSON.stringify(offer));
    },

    async answerCall() {
        await this.setupConnection();

        const answer = await this.pc.createAnswer();
        await this.pc.setLocalDescription(answer);

        DotNet.invokeMethodAsync("Velora.Server", "SendAnswer", JSON.stringify(answer));
    },

    async setupConnection() {
        this.pc = new RTCPeerConnection();

        this.localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        document.getElementById("localVideo").srcObject = this.localStream;

        this.localStream.getTracks().forEach(t => this.pc.addTrack(t, this.localStream));

        this.pc.ontrack = (e) => {
            document.getElementById("remoteVideo").srcObject = e.streams[0];
        };

        // ICE
        this.pc.onicecandidate = (event) => {
            if (event.candidate) {
                DotNet.invokeMethodAsync("Velora.Server", "SendIce", JSON.stringify(event.candidate));
            }
        };
    },

    receiveOffer(offer) {
        this.pc.setRemoteDescription(JSON.parse(offer));
    },

    receiveAnswer(answer) {
        this.pc.setRemoteDescription(JSON.parse(answer));
    },

    receiveIce(ice) {
        this.pc.addIceCandidate(JSON.parse(ice));
    },

    toggleMute() {
        this.localStream.getAudioTracks()[0].enabled =
            !this.localStream.getAudioTracks()[0].enabled;
    },

    toggleVideo() {
        this.localStream.getVideoTracks()[0].enabled =
            !this.localStream.getVideoTracks()[0].enabled;
    },

    endCall() {
        if (this.pc) this.pc.close();
    },

    playRingtone() {
        const audio = new Audio("/ringtone.mp3");
        audio.play();
    }
};
