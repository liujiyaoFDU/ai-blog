// 自动更新最后修改时间
document.addEventListener('DOMContentLoaded', function() {
    const lastModifiedElement = document.getElementById('last-modified');
    if (lastModifiedElement) {
        const lastModified = new Date(document.lastModified);
        const formatted = lastModified.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).replace(/\//g, '-') + ' ' + lastModified.toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit'
        });
        lastModifiedElement.textContent = formatted;
    }
});
