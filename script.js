document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.getAttribute('data-plan');
            const originalText = this.innerHTML;
            const isOutline = this.classList.contains('btn-outline');

            // Set Loading State
            this.innerHTML = 'Processing...';
            this.disabled = true;

            // Simulate Network Request (Stripe Checkout / Billing Backend)
            setTimeout(() => {
                // Remove Loading State
                this.innerHTML = originalText;
                this.disabled = false;

                // Show Success Message
                alert(`Redirecting to Stripe Checkout for the ${planName} Plan!\n(This is a simulated frontend action)`);
            }, 1200);
        });
    });
});
