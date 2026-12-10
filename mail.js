/* builds the e-mail links at load time so address harvesters reading the HTML don't find it */
document.querySelectorAll('[data-mail]').forEach(function(a){var e=['hello','vmacedo.com'].join('@');a.href='mailto:'+e;if(/\[at\]/.test(a.textContent))a.textContent=e});
