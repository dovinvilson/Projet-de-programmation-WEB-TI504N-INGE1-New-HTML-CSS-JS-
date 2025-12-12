
// 获取提交按钮

const button = document.getElementById('WWF');

button.addEventListener('click', () => {
  const confirmResult = confirm('Are you sure you want to go to an external site?');

  if (confirmResult) {
    window.location.href = 'https://www.wwf.fr/';
  }
});


const button2 = document.getElementById('GREENPEACE');

button2.addEventListener('click', () => {
  const confirmResult = confirm('Are you sure you want to go to an external site?');

  if (confirmResult) {
    window.location.href = 'https://www.greenpeace.fr/';
  }
});

const button3 = document.getElementById('UICN');

button3.addEventListener('click', () => {
  const confirmResult = confirm('Are you sure you want to go to an external site?');

  if (confirmResult) {
    window.location.href = 'https://iucn.org/fr';
  }
});


const button4 = document.getElementById('OMPE');

button4.addEventListener('click', () => {
  const confirmResult = confirm('Are you sure you want to go to an external site?');

  if (confirmResult) {
    window.location.href = 'https://www.ompe.org/';
  }
});


const button5 = document.getElementById('EDF');

button5.addEventListener('click', () => {
  const confirmResult = confirm('Are you sure you want to go to an external site?');

  if (confirmResult) {
    window.location.href = 'https://www.edf.org/';
  }
});






const submitButton = document.querySelector(".button");
// 获取表单
const donationForm = document.querySelector("form.personal-information");

// 添加点击事件监听器
submitButton.addEventListener("click", (event) => {
  // 阻止表单的默认提交行为
  event.preventDefault();

  // 显示弹窗
  const userConfirmed = confirm("Thank you for your donation! Your generosity is greatly appreciated.");

  // 如果用户点击了确认按钮
  if (userConfirmed) {
    donationForm.submit(); // 手动触发表单提交
  }
});
// 等待页面加载完成

