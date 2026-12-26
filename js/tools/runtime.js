let runtimeActive = false;

const footerRuntime = () => {
  if (!runtimeActive) {
    return;
  }

  const startTime = theme.footerStart;
  if (!startTime) {
    runtimeActive = false;
    return;
  }

  const startDate = new Date(startTime);
  const nowDate = new Date();
  const diff = nowDate.getTime() - startDate.getTime();
  const dayMs = 24 * 60 * 60 * 1000;
  const days = Math.max(0, Math.floor(diff / dayMs));

  const runtimeDays = document.getElementById("runtime_days");
  if (runtimeDays) runtimeDays.innerHTML = days;
};

export default function initFooterRuntime() {
  if (runtimeActive) {
    return;
  }

  runtimeActive = true;
  footerRuntime();
}
