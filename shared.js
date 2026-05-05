// CHANGE ME //////////////////////////////////////////////
var fullName = 'Dick Dukakis';
///////////////////////////////////////////////////////////



document.addEventListener('DOMContentLoaded', function () {
    var content = document.getElementById('content');
    var footer =
        '<hr>' +
        '<div class="footer">' +
            '&copy; 2007 ' + fullName + '. All Rights Reserved.' +
        '</div>';
    document.getElementById('shell').innerHTML =
        '<tr><td colspan="2" class="site-header">' +
            '<span class="name">' + fullName + '</span>' +
            '<span class="sub">Notary Public</span>' +
            '<img src="dukakis.jpg" alt="' + fullName + ', Notary Public">' +
        '</td></tr>' +
        '<tr><td colspan="2" class="rule"></td></tr>' +
        '<tr>' +
            '<td class="sidebar">' +
                '<a href="index.html" class="navbtn">Home</a>' +
                '<a href="services.html" class="navbtn">Services</a>' +
                '<a href="contact.html" class="navbtn">Contact</a>' +
            '</td>' +
            '<td class="content">' + content.innerHTML + footer + '</td>' +
        '</tr>';
    content.remove();
});
