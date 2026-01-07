import axios from 'axios';

let token = localStorage.getItem('todotoken');

// Tab 切換功能
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;

        // 移除所有 active class
        tabBtns.forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // 添加 active class
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// 顯示狀態消息
function showMessage(elementId, message, isSuccess = true) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.className = `status-message show ${isSuccess ? 'success' : 'error'}`;

    setTimeout(() => {
        element.classList.remove('show');
    }, 3000);
}

// 更新 UI 登入狀態
function updateAuthUI(isLoggedIn) {
    const authControls = document.getElementById('auth-controls');
    const tokenDiv = document.getElementById('token');
    const todoContent = document.getElementById('todo-content');
    const todoList = document.querySelector('.todo-list');

    if (isLoggedIn) {
        authControls.classList.remove('hidden');
        tokenDiv.classList.add('show');
        todoContent.classList.add('hidden');
        todoList.classList.remove('hidden');
    } else {
        authControls.classList.add('hidden');
        tokenDiv.classList.remove('show');
        todoContent.classList.remove('hidden');
        todoList.classList.add('hidden');
    }
}

// 註冊表單
const form = document.querySelector('#form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const Email = document.querySelector('#email');
    const NickName = document.querySelector('#nickname');
    const Password = document.querySelector('#password');

    if (Email.value.trim() !== '' && Password.value.trim() !== '') {
        let userData = {
            user: {
                email: Email.value,
                nickname: NickName.value,
                password: Password.value,
            },
        };
        axios
            .post('https://todoo.5xcamp.us/users', userData)
            .then(({ data }) => {
                console.log(data);
                showMessage('register-message', '註冊成功！請登入', true);
                form.reset();

                // 自動切換到登入頁面
                setTimeout(() => {
                    document.querySelector('[data-tab="login-tab"]').click();
                }, 1500);
            })
            .catch((err) => {
                console.log(err);
                const errorMsg = err.response?.data?.error || '註冊失敗，請稍後再試';
                showMessage('register-message', errorMsg, false);
            });
    }
});

// 登入表單
const login = document.querySelector('#login');
const tokenText = document.querySelector('#token-text');
login.addEventListener('submit', (e) => {
    e.preventDefault();
    const Email = document.querySelector('#email-login');
    const Password = document.querySelector('#password-login');

    if (Email.value.trim() !== '' && Password.value.trim() !== '') {
        let userData = {
            user: {
                email: Email.value,
                password: Password.value,
            },
        };

        axios
            .post('https://todoo.5xcamp.us/users/sign_in', userData)
            .then((data) => {
                token = data.headers.authorization;
                tokenText.textContent = token;
                localStorage.setItem('todotoken', token);
                console.log('登入成功');

                showMessage('login-message', '登入成功！', true);
                updateAuthUI(true);
                login.reset();
                refresh();
            })
            .catch((err) => {
                console.log(err);
                const errorMsg = err.response?.data?.error || '登入失敗，請檢查帳號密碼';
                showMessage('login-message', errorMsg, false);
            });
    }
});

// 檢查登入
const checkform = document.querySelector('#checkform');
checkform.addEventListener('submit', (e) => {
    e.preventDefault();
    const key = localStorage.getItem('todotoken');
    axios
        .get('https://todoo.5xcamp.us/check', {
            headers: {
                authorization: key,
            },
        })
        .then((data) => {
            showMessage('auth-status', data.data.message, true);
        })
        .catch((err) => {
            console.log(err);
            showMessage('auth-status', '驗證失敗，請重新登入', false);
        });
});
// 登出
const logout = document.querySelector('#logout');
logout.addEventListener('submit', (e) => {
    e.preventDefault();
    const key = localStorage.getItem('todotoken');
    axios
        .delete('https://todoo.5xcamp.us/users/sign_out', {
            headers: {
                authorization: key,
            },
        })
        .then((data) => {
            console.log(data);
            showMessage('auth-status', '登出成功', true);
            localStorage.removeItem('todotoken');
            token = null;
            tokenText.textContent = '尚未取得 token';
            updateAuthUI(false);

            // 清空待辦事項列表
            const ul = document.querySelector('.todo-list');
            while (ul.lastChild) {
                ul.lastChild.remove();
            }
        })
        .catch((err) => {
            console.log(err);
            showMessage('auth-status', '登出失敗', false);
        });
});
// 新增待辦事項
const addForm = document.querySelector('#addForm');
const ul = document.querySelector('.todo-list');
addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const key = localStorage.getItem('todotoken');

    if (!key) {
        alert('請先登入');
        return;
    }

    const input = document.querySelector('#addForm > input');
    const todoData = {
        todo: {
            content: `${input.value}`,
        },
    };

    axios
        .post('https://todoo.5xcamp.us/todos', todoData, {
            headers: {
                authorization: key,
            },
        })
        .then(({ data }) => {
            addForm.reset();
            refresh();
        })
        .catch((err) => {
            console.log(err);
            alert('新增失敗，請確認已登入');
        });
});

// 刷新待辦事項列表
function refresh() {
    while (ul.lastChild) {
        ul.lastChild.remove();
    }

    if (token) {
        axios
            .get('https://todoo.5xcamp.us/todos', {
                headers: {
                    authorization: token,
                },
            })
            .then(({ data }) => {
                if (data.todos.length === 0) {
                    ul.innerHTML = '<div class="empty-state"><p>尚無待辦事項，開始新增吧！</p></div>';
                } else {
                    data.todos.forEach((todo) => {
                        const isCompleted = todo.completed_at != null;
                        const liClass = isCompleted ? 'completed' : '';
                        const checked = isCompleted ? 'checked' : '';

                        let li = `<li class="${liClass}" data-id="${todo.id}">
                            <input type="checkbox" ${checked}>
                            <span>${todo.content}</span>
                            <button class="delete-btn">刪除</button>
                        </li>`;
                        ul.insertAdjacentHTML('beforeend', li);
                    });
                }
            })
            .catch((err) => {
                console.log(err);
                ul.innerHTML = '<div class="empty-state"><p>載入失敗，請重新登入</p></div>';
            });
    }
}

// 初始化
if (token) {
    updateAuthUI(true);
    tokenText.textContent = token;
}
refresh();

// 待辦事項操作（刪除、切換完成狀態）
ul.addEventListener('click', (e) => {
    let token = localStorage.getItem('todotoken');
    const li = e.target.closest('li');

    if (!li || !li.dataset.id) return;

    const id = li.dataset.id;

    // 刪除待辦事項
    if (e.target.classList.contains('delete-btn') || e.target.nodeName == 'BUTTON') {
        if (confirm('確定要刪除這個待辦事項嗎？')) {
            li.style.opacity = '0.5';
            axios
                .delete(`https://todoo.5xcamp.us/todos/${id}`, {
                    headers: {
                        authorization: token,
                    },
                })
                .then(({ data }) => {
                    console.log(data);
                    refresh();
                })
                .catch((err) => {
                    console.log(err);
                    li.style.opacity = '1';
                    alert('刪除失敗');
                });
        }
    }

    // 切換完成狀態
    if (e.target.nodeName == 'INPUT' && e.target.type === 'checkbox') {
        const wasCompleted = li.classList.contains('completed');

        // 先更新 UI
        if (wasCompleted) {
            li.classList.remove('completed');
        } else {
            li.classList.add('completed');
        }

        axios
            .patch(`https://todoo.5xcamp.us/todos/${id}/toggle`, '', {
                headers: {
                    authorization: token,
                },
            })
            .then(({ data }) => {
                console.log('狀態更新成功');
            })
            .catch((err) => {
                console.log(err);
                // 如果失敗，還原 UI
                if (wasCompleted) {
                    li.classList.add('completed');
                    e.target.checked = true;
                } else {
                    li.classList.remove('completed');
                    e.target.checked = false;
                }
                alert('更新失敗');
            });
    }
});
