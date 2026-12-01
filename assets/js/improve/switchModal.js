const modalIM = document.getElementById('ChooseWayComp');
const buttonofmodalIM = document.getElementById('btn-improve-card');
const closeImModal = document.getElementById('closeImModal');
const modalIM_ITS = document.getElementById('tesstImTrSk');

function improveOpenModal() {
    OpenCloseModal("modalIM","flex");
}

function improveCloseModal() {
    OpenCloseModal("modalIM","none");
}

function improveOpenModal_ImproveTranslateSkills() {
    OpenCloseModal("modalIM_ITS","flex");
}

function improveCloseModal_ImproveTranslateSkills() {
    OpenCloseModal("modalIM_ITS","none");
}
