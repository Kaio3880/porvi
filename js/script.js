// Mostrar apenas a seção selecionada
function showSection(sectionId) {
  // Ocultar todas as seções
  document.querySelectorAll('.section').forEach(sec => sec.classList.add('d-none'));
  // Mostrar a seção selecionada
  document.getElementById(sectionId).classList.remove('d-none');

  // Atualizar link ativo
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => {
    if(link.textContent.trim().toLowerCase() === sectionId.toLowerCase()) {
      link.classList.add('active');
    }
  });
}
