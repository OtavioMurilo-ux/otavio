// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar primeira linha de peças vazia
    addPartRow();
    
    // Setar data de hoje como padrão
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dateIssue').value = today;
});

// Carregar Logo
function loadLogo(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.getElementById('logo-preview');
            img.src = e.target.result;
            img.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
}

// Adicionar linha de peça
function addPartRow() {
    const tbody = document.querySelector('#partsTable tbody');
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td class="border border-gray-300 p-1">
            <input type="text" placeholder="Descrição da peça" class="w-full p-1 text-sm border border-gray-300 rounded">
        </td>
        <td class="border border-gray-300 p-1">
            <input type="text" placeholder="Marca" class="w-full p-1 text-sm border border-gray-300 rounded">
        </td>
        <td class="border border-gray-300 p-1 text-center">
            <input type="number" placeholder="1" min="1" value="1" 
                   class="qtd w-full p-1 text-sm text-center border border-gray-300 rounded" 
                   oninput="calculateTotals()">
        </td>
        <td class="border border-gray-300 p-1">
            <input type="number" placeholder="0.00" step="0.01" 
                   class="unit-price w-full p-1 text-sm border border-gray-300 rounded" 
                   oninput="calculateTotals()">
        </td>
        <td class="border border-gray-300 p-1 text-right text-sm row-total">R$ 0,00</td>
        <td class="border border-gray-300 p-1 text-center actions-col">
            <button class="bg-red-600 text-white px-2 py-1 text-xs rounded hover:bg-red-700 transition" onclick="removeRow(this)">X</button>
        </td>
    `;
    
    tbody.appendChild(row);
}

// Calcular totais
function calculateTotals() {
    const rows = document.querySelectorAll('#partsTable tbody tr');
    let totalParts = 0;
    
    rows.forEach(row => {
        const qtd = parseFloat(row.querySelector('.qtd').value) || 0;
        const unitPrice = parseFloat(row.querySelector('.unit-price').value) || 0;
        const rowTotal = qtd * unitPrice;
        
        row.querySelector('.row-total').textContent = formatCurrency(rowTotal);
        totalParts += rowTotal;
    });
    
    document.getElementById('totalPartsDisplay').textContent = formatCurrency(totalParts);
    
    const laborCost = parseFloat(document.getElementById('laborCost').value) || 0;
    const grandTotal = totalParts + laborCost;
    
    document.getElementById('grandTotal').textContent = formatCurrency(grandTotal);
}

// Formatar moeda
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}
