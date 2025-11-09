// jQuery Document Ready
$(document).ready(function() {
    
    // ==================== FILTER FUNCTIONALITY ====================
    
    // Filter buttons click handler
    $('.btn-filter').on('click', function() {
        // Remove active class from all buttons
        $('.btn-filter').removeClass('active');
        
        // Add active class to clicked button
        $(this).addClass('active');
        
        // Get selected city
        const selectedCity = $(this).data('city');
        
        // Filter hotels with animation
        if (selectedCity === 'all') {
            // Show all hotels with fade effect
            $('.hotel-item').each(function(index) {
                $(this).delay(index * 100).fadeIn(500).removeClass('hidden');
            });
        } else {
            // Hide all hotels first
            $('.hotel-item').fadeOut(300, function() {
                $(this).addClass('hidden');
            });
            
            // Show only matching hotels
            setTimeout(function() {
                $('.hotel-item[data-city="' + selectedCity + '"]').each(function(index) {
                    $(this).delay(index * 100).fadeIn(500).removeClass('hidden');
                });
            }, 300);
        }
    });
    
    
    // ==================== BOOKING MODAL FUNCTIONALITY ====================
    
    // When booking modal opens, populate hotel data
    $('#bookingModal').on('show.bs.modal', function (event) {
        const button = $(event.relatedTarget);
        const hotelName = button.data('hotel');
        const price = button.data('price');
        
        // Update modal fields
        $('#modalHotelName').val(hotelName);
        $('#modalPrice').val('from ' + price + ' ₸');
        
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        $('#checkIn').attr('min', today);
        $('#checkOut').attr('min', today);
    });
    
    // Check-in date change handler
    $('#checkIn').on('change', function() {
        const checkInDate = $(this).val();
        $('#checkOut').attr('min', checkInDate);
    });
    
    // Booking form submission
    $('#bookingForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const guestName = $('#guestName').val();
        const guestEmail = $('#guestEmail').val();
        const guestPhone = $('#guestPhone').val();
        const checkIn = $('#checkIn').val();
        const checkOut = $('#checkOut').val();
        const hotelName = $('#modalHotelName').val();
        
        // Validate dates
        if (new Date(checkOut) <= new Date(checkIn)) {
            alert('Check-out date must be later than check-in date!');
            return;
        }
        
        // Show success message with animation
        alert('Thank you, ' + guestName + '!\n\nYour booking at ' + hotelName + ' has been accepted.\n\nDates: from ' + checkIn + ' to ' + checkOut + '\n\nConfirmation sent to ' + guestEmail);
        
        // Close modal and reset form
        $('#bookingModal').modal('hide');
        $('#bookingForm')[0].reset();
    });
    
    
    // ==================== REVIEW FORM FUNCTIONALITY ====================
    
    // Star rating functionality
    let selectedRating = 0;
    
    $('.star').on('click', function() {
        selectedRating = $(this).data('rating');
        $('#reviewRating').val(selectedRating);
        
        // Update star display
        $('.star').each(function() {
            const starRating = $(this).data('rating');
            if (starRating <= selectedRating) {
                $(this).text('★').addClass('active');
            } else {
                $(this).text('☆').removeClass('active');
            }
        });
    });
    
    // Star hover effect
    $('.star').on('mouseenter', function() {
        const hoverRating = $(this).data('rating');
        
        $('.star').each(function() {
            const starRating = $(this).data('rating');
            if (starRating <= hoverRating) {
                $(this).text('★');
            } else {
                $(this).text('☆');
            }
        });
    });
    
    $('.rating-input').on('mouseleave', function() {
        // Restore selected rating
        $('.star').each(function() {
            const starRating = $(this).data('rating');
            if (starRating <= selectedRating) {
                $(this).text('★').addClass('active');
            } else {
                $(this).text('☆').removeClass('active');
            }
        });
    });
    
    // Review form submission
    $('#reviewForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const reviewName = $('#reviewName').val();
        const reviewEmail = $('#reviewEmail').val();
        const reviewHotel = $('#reviewHotel').val();
        const reviewRating = $('#reviewRating').val();
        const reviewText = $('#reviewText').val();
        
        // Validate rating
        if (reviewRating === '0') {
            alert('Please select a rating!');
            return;
        }
        
        // Show success message
        alert('Thank you for your review, ' + reviewName + '!\n\nYour rating: ' + reviewRating + ' stars\n\nWe will publish your review after moderation.');
        
        // Reset form
        $('#reviewForm')[0].reset();
        selectedRating = 0;
        $('.star').text('☆').removeClass('active');
        $('#reviewRating').val('0');
        
        // Scroll to top with animation
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });
    
    
    // ==================== CONTACT FORM FUNCTIONALITY ====================
    
    // Contact form submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const contactName = $('#contactName').val();
        const contactEmail = $('#contactEmail').val();
        const contactPhone = $('#contactPhone').val();
        const contactSubject = $('#contactSubject option:selected').text();
        const contactMessage = $('#contactMessage').val();
        
        // Validate subject
        if ($('#contactSubject').val() === '') {
            alert('Please select a subject!');
            return;
        }
        
        // Show success message
        alert('Thank you for contacting us, ' + contactName + '!\n\nSubject: ' + contactSubject + '\n\nWe will reach you via email ' + contactEmail + ' within 24 hours.');
        
        // Reset form
        $('#contactForm')[0].reset();
        
        // Scroll to top with animation
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });
    
    
    // ==================== ANIMATION EFFECTS ====================
    
    // Animate hotel cards on page load
    $('.hotel-card').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(30px)'
        });
        
        $(this).delay(index * 100).animate({
            'opacity': '1'
        }, 600, function() {
            $(this).css('transform', 'translateY(0)');
        });
    });
    
    // Animate review cards on page load
    $('.review-card').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateX(-30px)'
        });
        
        $(this).delay(index * 150).animate({
            'opacity': '1'
        }, 600, function() {
            $(this).css('transform', 'translateX(0)');
        });
    });
    
    // Animate stat cards on page load
    $('.stat-card').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'scale(0.8)'
        });
        
        $(this).delay(index * 100).animate({
            'opacity': '1'
        }, 500, function() {
            $(this).css('transform', 'scale(1)');
        });
    });
    
    // Animate contact info cards on page load
    $('.contact-info-card').each(function(index) {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(30px)'
        });
        
        $(this).delay(index * 150).animate({
            'opacity': '1'
        }, 600, function() {
            $(this).css('transform', 'translateY(0)');
        });
    });
    
    
    // ==================== SMOOTH SCROLL ====================
    
    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.hash);
        
        if (target.length) {
            e.preventDefault();
            
            $('html, body').animate({
                scrollTop: target.offset().top - 100
            }, 800);
        }
    });
    
    
    // ==================== FORM VALIDATION ENHANCEMENTS ====================
    
    // Email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Phone validation
    function validatePhone(phone) {
        const re = /^[\d\s\+\-\(\)]+$/;
        return re.test(phone);
    }
    
    // Real-time email validation
    $('input[type="email"]').on('blur', function() {
        const email = $(this).val();
        if (email && !validateEmail(email)) {
            $(this).addClass('is-invalid');
            alert('Please enter a valid email address');
        } else {
            $(this).removeClass('is-invalid');
        }
    });
    
    // Real-time phone validation
    $('input[type="tel"]').on('blur', function() {
        const phone = $(this).val();
        if (phone && !validatePhone(phone)) {
            $(this).addClass('is-invalid');
            alert('Please enter a valid phone number');
        } else {
            $(this).removeClass('is-invalid');
        }
    });
    
    
    // ==================== NAVBAR SCROLL EFFECT ====================
    
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.header-main').css('box-shadow', '0 5px 20px rgba(0,0,0,0.15)');
        } else {
            $('.header-main').css('box-shadow', '0 2px 10px rgba(0,0,0,0.1)');
        }
    });
    
    
    // ==================== ACCORDION ANIMATION ====================
    
    // Add custom animation to Bootstrap accordion
    $('.accordion-button').on('click', function() {
        $(this).toggleClass('collapsed');
    });
    
    
    // ==================== MODAL FADE ENHANCEMENTS ====================
    
    // Custom modal animations
    $('.modal').on('show.bs.modal', function() {
        $(this).find('.modal-dialog').css({
            'transform': 'scale(0.8)',
            'opacity': '0'
        }).animate({
            'opacity': '1'
        }, 300, function() {
            $(this).css('transform', 'scale(1)');
        });
    });
    
    
    // ==================== BUTTON CLICK EFFECTS ====================
    
    // Add ripple effect to buttons
    $('.btn-book, .btn-filter, .btn-primary').on('click', function(e) {
        const btn = $(this);
        const ripple = $('<span class="ripple"></span>');
        
        btn.css('position', 'relative').css('overflow', 'hidden');
        
        ripple.css({
            'position': 'absolute',
            'border-radius': '50%',
            'background': 'rgba(255, 255, 255, 0.6)',
            'width': '20px',
            'height': '20px',
            'left': e.pageX - btn.offset().left - 10,
            'top': e.pageY - btn.offset().top - 10,
            'transform': 'scale(0)',
            'transition': 'transform 0.6s ease-out'
        });
        
        btn.append(ripple);
        
        setTimeout(function() {
            ripple.css('transform', 'scale(10)');
        }, 10);
        
        setTimeout(function() {
            ripple.remove();
        }, 600);
    });
    
    
    // ==================== SCROLL TO TOP BUTTON ====================
    
    // Create scroll to top button
    $('body').append('<button id="scrollToTop" style="display:none; position:fixed; bottom:30px; right:30px; z-index:999; width:50px; height:50px; border-radius:50%; background:linear-gradient(135deg, #667eea 0%, #764ba2 100%); color:white; border:none; cursor:pointer; box-shadow:0 5px 15px rgba(0,0,0,0.2); font-size:1.5rem;">↑</button>');
    
    // Show/hide scroll to top button
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) {
            $('#scrollToTop').fadeIn();
        } else {
            $('#scrollToTop').fadeOut();
        }
    });
    
    // Scroll to top on button click
    $('#scrollToTop').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });
    
});


// ==================== VANILLA JAVASCRIPT FUNCTIONALITY ====================

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    
    // Console welcome message
    console.log('%cKazHotels', 'font-size: 30px; font-weight: bold; color: #667eea;');
    console.log('%cWelcome to the best website for finding hotels in Kazakhstan!', 'font-size: 14px; color: #764ba2;');
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    
    // ==================== FORM REQUIRED FIELD INDICATORS ====================
    
    // Add asterisk to required fields
    const requiredInputs = document.querySelectorAll('input[required], textarea[required], select[required]');
    requiredInputs.forEach(function(input) {
        const label = input.previousElementSibling;
        if (label && label.tagName === 'LABEL' && !label.textContent.includes('*')) {
            label.innerHTML = label.textContent + ' <span style="color: red;">*</span>';
        }
    });
    
    
    // ==================== PREVENT FORM DOUBLE SUBMISSION ====================
    
    const forms = document.querySelectorAll('form');
    forms.forEach(function(form) {
        form.addEventListener('submit', function() {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                
                setTimeout(function() {
                    submitBtn.disabled = false;
                    submitBtn.textContent = submitBtn.getAttribute('data-original-text') || 'Submit';
                }, 3000);
            }
        });
    });
    
    
    // ==================== LAZY LOADING EFFECT ====================
    
    // Observe elements for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(function(section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    
    // ==================== NAVBAR ACTIVE LINK HIGHLIGHT ====================
    
    // Highlight current page in navigation
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(function(link) {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    
    // ==================== PREVENT EMPTY FORM SUBMISSION ====================
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let allFilled = true;
            
            requiredFields.forEach(function(field) {
                if (!field.value.trim()) {
                    allFilled = false;
                    field.style.borderColor = 'red';
                    
                    setTimeout(function() {
                        field.style.borderColor = '';
                    }, 2000);
                }
            });
            
            if (!allFilled) {
                e.preventDefault();
                alert('Please fill out all required fields!');
            }
        });
    });
    
    
    // ==================== DYNAMIC COPYRIGHT YEAR ====================
    
    const copyrightElements = document.querySelectorAll('.footer-copyright');
    const currentYear = new Date().getFullYear();
    
    copyrightElements.forEach(function(element) {
        if (element.textContent.includes('2025')) {
            element.textContent = element.textContent.replace('2025', currentYear);
        }
    });
    
});
