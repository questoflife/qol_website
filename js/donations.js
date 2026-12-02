// Connect each donation field to the limits set in the page. Show feedback
// and enable Donate when the current amount is within those limits.
document.querySelectorAll(".donation-controls").forEach(function (controls) {
    const input = controls.querySelector("input");
    const button = controls.querySelector("button");
    const error = controls.querySelector(".donation-error");
    const status = controls.querySelector(".donation-status");
    const minimum = BigInt(input.dataset.minPence);
    const maximum = BigInt(input.dataset.maxPence);

    function pounds(pence) {
        return "£" + pence / 100n + "." + String(pence % 100n).padStart(2, "0");
    }

    // Check the current amount and give feedback from a rejected paste priority.
    function validate(editError = "") {
        const amount = currencyInputPence(input);
        let message = "";
        if (amount === null) {
            message = "Enter a valid amount";
        } else if (amount < minimum) {
            message = "Minimum " + pounds(minimum);
        } else if (amount > maximum) {
            message = "Maximum " + pounds(maximum);
        }

        button.disabled = Boolean(message);
        error.textContent = editError || message;
        if (!editError && amount !== null && amount > maximum) {
            const contact = document.createElement("a");
            contact.href = "mailto:admin@questoflife.org";
            contact.textContent = "admin@questoflife.org";
            error.append(". For larger donations, email ", contact);
        }
        error.hidden = !error.textContent;
        if (!message) {
            input.removeAttribute("aria-invalid");
        } else {
            input.setAttribute("aria-invalid", "true");
        }
    }

    // Recheck after the editor finishes so validation sees the final amount.
    attachCurrencyInput(input, function (message) {
        status.textContent = "";
        validate(message);
    });
    button.addEventListener("click", function () {
        status.textContent = "Checkout is unavailable in this preview.";
    });
    validate();
});
