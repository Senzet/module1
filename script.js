// Mảng để lưu trữ danh sách game (dữ liệu tạm thời)
let games = [
    { id: 1, title: 'The Witcher 3', genre: 'RPG', releaseYear: 2015 },
    { id: 2, title: 'CS:GO', genre: 'FPS', releaseYear: 2012 }
];

let nextId = 3; // ID tiếp theo cho game mới
let isEditing = false; // Trạng thái xem đang Sửa hay Thêm mới

// Lấy các phần tử DOM
const gameForm = document.getElementById('gameForm');
const gameList = document.getElementById('gameList');
const submitButton = document.getElementById('submitButton');
const gameIdInput = document.getElementById('gameId');
const titleInput = document.getElementById('title');
const genreInput = document.getElementById('genre');
const releaseYearInput = document.getElementById('releaseYear');

/**
 * Hàm hiển thị danh sách game lên bảng.
 */
function renderGameList() {
    gameList.innerHTML = ''; // Xóa nội dung cũ
    
    // Lặp qua mảng games để tạo các hàng (<tr>)
    games.forEach(game => {
        const row = gameList.insertRow();
        row.dataset.id = game.id; // Lưu ID game vào hàng

        row.innerHTML = `
            <td>${game.id}</td>
            <td>${game.title}</td>
            <td>${game.genre}</td>
            <td>${game.releaseYear}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editGame(${game.id})">Sửa</button>
                <button class="action-btn delete-btn" onclick="deleteGame(${game.id})">Xóa</button>
            </td>
        `;
    });
}

/**
 * Xử lý sự kiện khi submit form (Thêm hoặc Sửa).
 * @param {Event} e - Sự kiện form submit.
 */
gameForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Ngăn chặn form submit mặc định

    const title = titleInput.value.trim();
    const genre = genreInput.value.trim();
    const releaseYear = parseInt(releaseYearInput.value);
    
    // Kiểm tra dữ liệu hợp lệ (tối thiểu)
    if (!title || !genre || isNaN(releaseYear)) {
        alert('Vui lòng nhập đầy đủ và chính xác thông tin.');
        return;
    }

    if (isEditing) {
        // --- CHỨC NĂNG SỬA (Cập nhật) ---
        const idToUpdate = parseInt(gameIdInput.value);
        const gameIndex = games.findIndex(g => g.id === idToUpdate);

        if (gameIndex !== -1) {
            games[gameIndex] = {
                id: idToUpdate,
                title: title,
                genre: genre,
                releaseYear: releaseYear
            };
        }
        
        isEditing = false;
        submitButton.textContent = 'Thêm Game';
        gameForm.reset(); // Xóa trắng form sau khi cập nhật
        alert('Game đã được cập nhật!');

    } else {
        // --- CHỨC NĂNG THÊM MỚI ---
        const newGame = {
            id: nextId++, // Tăng ID lên cho game tiếp theo
            title: title,
            genre: genre,
            releaseYear: releaseYear
        };
        
        games.push(newGame); // Thêm vào mảng
        gameForm.reset(); // Xóa trắng form
        alert('Game mới đã được thêm!');
    }

    renderGameList(); // Cập nhật lại giao diện
});

/**
 * Xử lý chức năng SỬA Game.
 * Điền thông tin game vào form và chuyển sang trạng thái Sửa.
 * @param {number} id - ID của game cần sửa.
 */
function editGame(id) {
    const gameToEdit = games.find(g => g.id === id);
    
    if (gameToEdit) {
        // 1. Điền dữ liệu vào form
        gameIdInput.value = gameToEdit.id;
        titleInput.value = gameToEdit.title;
        genreInput.value = gameToEdit.genre;
        releaseYearInput.value = gameToEdit.releaseYear;
        
        // 2. Chuyển trạng thái Sửa
        isEditing = true;
        submitButton.textContent = 'Lưu Thay Đổi';
        
        // 3. Cuộn lên đầu trang (hoặc form) để người dùng dễ sửa
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

/**
 * Xử lý chức năng XÓA Game.
 * @param {number} id - ID của game cần xóa.
 */
function deleteGame(id) {
    // Hỏi xác nhận trước khi xóa
    if (confirm('Bạn có chắc chắn muốn xóa game này không?')) {
        // Lọc ra các game có ID KHÔNG phải là ID cần xóa
        games = games.filter(game => game.id !== id);
        
        renderGameList(); // Cập nhật lại giao diện
        alert('Game đã được xóa!');
    }
}

// Gọi hàm lần đầu để hiển thị danh sách game mặc định
document.addEventListener('DOMContentLoaded', renderGameList);