// helper untuk index.html
function openDocumentReaderModal(taskTitle) {
  const safe = encodeURIComponent(taskTitle || '');
  window.location.href = `reader_canvas.html?task=${safe}`;
}

