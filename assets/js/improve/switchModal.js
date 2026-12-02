const modalIM = document.getElementById('ChooseWayComp');
const buttonofmodalIM = document.getElementById('btn-improve-card');
const closeImModal = document.getElementById('closeImModal');
const modalIM_ITS = document.getElementById('tesstImTrSk');

function improveOpenModal() {
    OpenCloseModal("ChooseWayComp","flex");
}

function improveCloseModal() {
    OpenCloseModal("ChooseWayComp","none");
}

function improveOpenModal_ImproveTranslateSkills() {
    OpenCloseModal("tesstImTrSk","flex");
}

function improveCloseModal_ImproveTranslateSkills() {
    OpenCloseModal("tesstImTrSk","none");
}
