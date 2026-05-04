document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const grid = document.getElementById('commandsGrid');
    const searchInput = document.getElementById('searchInput');
    const toast = document.getElementById('toast');
    
    // OS Toggle Buttons
    const btnLinux = document.getElementById('btnLinux');
    const btnWindows = document.getElementById('btnWindows');
    let currentOs = 'linux'; // Default OS

    // Config Inputs
    const inputs = {
        user: document.getElementById('inputUser'),
        password: document.getElementById('inputPassword'),
        domain: document.getElementById('inputDomain'),
        fqdn: document.getElementById('inputFqdn')
    };

    // Default placeholders if input is empty
    const defaults = {
        user: '{user}',
        password: '{password}',
        domain: '{domain}',
        fqdn: '{fqdn}'
    };

    // Handle OS Toggle
    btnLinux.addEventListener('click', () => {
        currentOs = 'linux';
        btnLinux.classList.add('active');
        btnWindows.classList.remove('active');
        renderCommands();
    });

    btnWindows.addEventListener('click', () => {
        currentOs = 'windows';
        btnWindows.classList.add('active');
        btnLinux.classList.remove('active');
        renderCommands();
    });

    // Replace variables in command string (for copying)
    function formatCommand(commandTemplate) {
        let cmd = commandTemplate;
        
        for (const [key, inputEl] of Object.entries(inputs)) {
            const val = inputEl.value.trim() !== '' ? inputEl.value : defaults[key];
            const regex = new RegExp(`\\{${key}\\}`, 'g');
            cmd = cmd.replace(regex, val);
        }
        return cmd;
    }

    // Replace variables with HTML highlights (for display)
    function formatCommandHTML(commandTemplate) {
        let cmd = commandTemplate;
        
        for (const [key, inputEl] of Object.entries(inputs)) {
            const val = inputEl.value.trim() !== '' ? inputEl.value : defaults[key];
            const regex = new RegExp(`\\{${key}\\}`, 'g');
            
            if (val !== defaults[key]) {
                cmd = cmd.replace(regex, `<span class="var-hl">${val}</span>`);
            } else {
                cmd = cmd.replace(regex, `<span style="color: var(--text-secondary)">${val}</span>`);
            }
        }
        return cmd;
    }

    // Copy to clipboard
    window.copyCommand = function(index) {
        // Find the command in the filtered data, so we need to look it up by its actual object or store index
        const cmdData = commandsData[index];
        const finalCmd = formatCommand(cmdData.command);
        
        navigator.clipboard.writeText(finalCmd).then(() => {
            showToast();
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    };

    // Show Toast
    let toastTimeout;
    function showToast() {
        toast.classList.remove('hidden');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.add('hidden');
        }, 2000);
    }

    // Render commands based on OS, inputs, and search
    function renderCommands() {
        const searchTerm = searchInput.value.toLowerCase();
        grid.innerHTML = ''; // Clear grid

        commandsData.forEach((cmd, index) => {
            // Filter by OS
            if (cmd.os !== currentOs && cmd.os !== 'both') {
                return;
            }

            // Filter by Search Term
            if (!cmd.title.toLowerCase().includes(searchTerm) && 
                !cmd.description.toLowerCase().includes(searchTerm) &&
                !cmd.category.toLowerCase().includes(searchTerm)) {
                return;
            }

            const htmlCmd = formatCommandHTML(cmd.command);

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-header">
                    <div class="card-title-group">
                        <span class="card-category">${cmd.category}</span>
                        <h3 class="card-title">${cmd.title}</h3>
                    </div>
                </div>
                <p class="card-desc">${cmd.description}</p>
                <div class="code-container">
                    <code>${htmlCmd}</code>
                    <button class="copy-btn" onclick="copyCommand(${index})" title="Copy to clipboard">
                        <i class="ph ph-copy"></i>
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Event Listeners
    searchInput.addEventListener('input', renderCommands);
    
    for (const key in inputs) {
        inputs[key].addEventListener('input', renderCommands);
    }

    // Initial render
    renderCommands();
});
