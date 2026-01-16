
const form = document.getElementById('consultancyForm');
const responseEl = document.getElementById('response');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    try {
        const res = await fetch(
            'https://script.google.com/macros/s/AKfycbxAHZEtjbS1jRUBQCI0qy3i98tk6sOYAk0Us5BERtTKYQKILS05QDZCpSi8oyOVYA1KgA/exec',
            {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            }
        );

        const result = await res.json();

        if (result.status === 'success') {
            responseEl.textContent = 'Form submitted successfully!';
            form.reset();
        } else {
            responseEl.textContent = 'Submission failed.';
        }

    } catch (err) {
        responseEl.textContent = 'Network error.';
    }
});




// Function to get a specific URL parameter value
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// When the page loads, populate the hidden fields
window.onload = function () {
    document.getElementById('utm_source').value = getUrlParameter('utm_source');
    document.getElementById('utm_medium').value = getUrlParameter('utm_medium');
    document.getElementById('utm_campaign').value = getUrlParameter('utm_campaign');
};