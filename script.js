function currencyExchange() {
    let currency = parseInt(document.getElementById('currency').value);
    let fromCurrency = document.getElementById('fromCurrency').value;
    let toCurrency = document.getElementById('toCurrency').value;
    let amount = currency;
    if (fromCurrency === 'USD' && toCurrency === 'VND') {
        amount = currency*26350;
    }
    else if (fromCurrency === 'VND' && toCurrency === 'USD') {
        amount = currency/26350;
    }
    document.getElementById('result').innerHTML = "Result = " + amount + ' ' + toCurrency;
}