document.addEventListener('DOMContentLoaded', function() {
    // Assessment configuration
    let currentAssessment = null;
    let assessmentResults = {
        quality: {},
        readability: {},
        ergonomics: {},
        compliance: {}
    };
    
    // Configuration form
    document.getElementById('assessmentConfigForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        currentAssessment = {
            displayType: document.getElementById('displayType').value,
            screenSize: parseInt(document.getElementById('screenSize').value),
            resolution: document.getElementById('resolution').value,
            environment: document.getElementById('environment').value,
            startTime: new Date()
        };
        
        document.querySelector('.assessment-setup').style.display = 'none';
        document.getElementById('qualitySection').style.display = 'block';
        
        showNotification('Assessment configured successfully');
    });
    
    // Navigation
    document.getElementById('qualityBtn').addEventListener('click', function() {
        hideAllSections();
        document.getElementById('qualitySection').style.display = 'block';
    });
    
    document.getElementById('readabilityBtn').addEventListener('click', function() {
        hideAllSections();
        document.getElementById('readabilitySection').style.display = 'block';
    });
    
    document.getElementById('ergonomicsBtn').addEventListener('click', function() {
        hideAllSections();
        document.getElementById('ergonomicsSection').style.display = 'block';
    });
    
    document.getElementById('complianceBtn').addEventListener('click', function() {
        hideAllSections();
        document.getElementById('complianceSection').style.display = 'block';
    });
    
    function hideAllSections() {
        document.getElementById('qualitySection').style.display = 'none';
        document.getElementById('readabilitySection').style.display = 'none';
        document.getElementById('ergonomicsSection').style.display = 'none';
        document.getElementById('complianceSection').style.display = 'none';
        document.getElementById('resultsSection').style.display = 'none';
    }
    
    // Quality assessment
    document.getElementById('colorTestBtn').addEventListener('click', function() {
        // Simulate color accuracy test
        const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
        let colorResults = [];
        
        colors.forEach(color => {
            // Simulate color accuracy measurement
            const accuracy = Math.random() * 20 + 80; // 80-100%
            colorResults.push({ color, accuracy: accuracy.toFixed(1) });
        });
        
        const avgAccuracy = colorResults.reduce((sum, result) => sum + parseFloat(result.accuracy), 0) / colorResults.length;
        
        document.getElementById('colorResults').innerHTML = `
            <h4>Color Accuracy Results</h4>
            <p>Average Color Accuracy: ${avgAccuracy.toFixed(1)}%</p>
            <div class="color-results">
                ${colorResults.map(result => 
                    `<div class="color-result">
                        <div class="color-sample" style="background-color: ${result.color};"></div>
                        <span>${result.accuracy}%</span>
                    </div>`
                ).join('')}
            </div>
        `;
        
        assessmentResults.quality.colorAccuracy = avgAccuracy;
        showNotification('Color test completed');
    });
    
    document.getElementById('brightnessTestBtn').addEventListener('click', function() {
        // Simulate brightness and contrast test
        const brightness = Math.random() * 50 + 200; // 200-250 cd/m²
        const contrast = Math.random() * 200 + 800; // 800-1000:1
        
        document.getElementById('brightnessResults').innerHTML = `
            <h4>Brightness & Contrast Results</h4>
            <p>Brightness: ${brightness.toFixed(1)} cd/m²</p>
            <p>Contrast Ratio: ${contrast.toFixed(0)}:1</p>
            <div class="brightness-bar">
                <div class="brightness-fill" style="width: ${Math.min(brightness / 3, 100)}%"></div>
            </div>
        `;
        
        assessmentResults.quality.brightness = brightness;
        assessmentResults.quality.contrast = contrast;
        showNotification('Brightness test completed');
    });
    
    document.getElementById('pixelTestBtn').addEventListener('click', function() {
        // Simulate pixel response test
        const responseTime = Math.random() * 5 + 1; // 1-6ms
        const deadPixels = Math.floor(Math.random() * 3); // 0-2 dead pixels
        
        document.getElementById('pixelResults').innerHTML = `
            <h4>Pixel Response Results</h4>
            <p>Response Time: ${responseTime.toFixed(1)}ms</p>
            <p>Dead Pixels: ${deadPixels}</p>
            <p class="${responseTime < 5 ? 'good' : 'poor'}">
                ${responseTime < 5 ? '✓ Good response time' : '⚠ Slow response time'}
            </p>
        `;
        
        assessmentResults.quality.responseTime = responseTime;
        assessmentResults.quality.deadPixels = deadPixels;
        showNotification('Pixel test completed');
    });
    
    // Readability test
    const fontSizeInput = document.getElementById('fontSize');
    const fontSizeValue = document.getElementById('fontSizeValue');
    const sampleText = document.getElementById('sampleText');
    
    fontSizeInput.addEventListener('input', function() {
        fontSizeValue.textContent = this.value + 'px';
        sampleText.style.fontSize = this.value + 'px';
    });
    
    document.getElementById('fontFamily').addEventListener('change', function() {
        sampleText.style.fontFamily = this.value;
    });
    
    document.getElementById('textColor').addEventListener('input', function() {
        sampleText.style.color = this.value;
    });
    
    document.getElementById('bgColor').addEventListener('input', function() {
        sampleText.style.backgroundColor = this.value;
    });
    
    document.getElementById('calculateReadabilityBtn').addEventListener('click', function() {
        const fontSize = parseInt(fontSizeInput.value);
        const textColor = document.getElementById('textColor').value;
        const bgColor = document.getElementById('bgColor').value;
        
        // Calculate contrast ratio
        const contrastRatio = calculateContrastRatio(textColor, bgColor);
        
        // Calculate visual angle (simplified)
        const viewingDistance = 60; // cm (assumed)
        const visualAngle = (fontSize / viewingDistance) * (180 / Math.PI) * 2.54; // degrees
        
        const readabilityScore = calculateReadabilityScore(fontSize, contrastRatio, visualAngle);
        
        document.getElementById('readabilityResults').innerHTML = `
            <h4>Readability Metrics</h4>
            <p>Font Size: ${fontSize}px</p>
            <p>Contrast Ratio: ${contrastRatio.toFixed(2)}:1</p>
            <p>Visual Angle: ${visualAngle.toFixed(2)}°</p>
            <p>Readability Score: ${readabilityScore.toFixed(1)}/100</p>
            <div class="readability-bar">
                <div class="readability-fill" style="width: ${readabilityScore}%"></div>
            </div>
        `;
        
        assessmentResults.readability = {
            fontSize,
            contrastRatio,
            visualAngle,
            readabilityScore
        };
        
        showNotification('Readability analysis completed');
    });
    
    function calculateContrastRatio(color1, color2) {
        const l1 = getLuminance(color1);
        const l2 = getLuminance(color2);
        const brightest = Math.max(l1, l2);
        const darkest = Math.min(l1, l2);
        return (brightest + 0.05) / (darkest + 0.05);
    }
    
    function getLuminance(color) {
        const rgb = hexToRgb(color);
        const rsRGB = rgb.r / 255;
        const gsRGB = rgb.g / 255;
        const bsRGB = rgb.b / 255;
        
        const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
        const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
        const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);
        
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }
    
    function hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    
    function calculateReadabilityScore(fontSize, contrastRatio, visualAngle) {
        let score = 0;
        
        // Font size score (0-30 points)
        if (fontSize >= 16) score += 30;
        else if (fontSize >= 12) score += 20;
        else if (fontSize >= 10) score += 10;
        
        // Contrast score (0-40 points)
        if (contrastRatio >= 7) score += 40;
        else if (contrastRatio >= 4.5) score += 30;
        else if (contrastRatio >= 3) score += 20;
        else score += 10;
        
        // Visual angle score (0-30 points)
        if (visualAngle >= 0.3) score += 30;
        else if (visualAngle >= 0.2) score += 20;
        else if (visualAngle >= 0.15) score += 10;
        
        return Math.min(score, 100);
    }
    
    // Ergonomics assessment
    document.getElementById('distanceTestBtn').addEventListener('click', function() {
        // Simulate distance measurement
        const distance = Math.random() * 20 + 50; // 50-70 cm
        const optimal = distance >= 50 && distance <= 70;
        
        document.getElementById('distanceResults').innerHTML = `
            <h4>Viewing Distance Results</h4>
            <p>Measured Distance: ${distance.toFixed(1)} cm</p>
            <p class="${optimal ? 'good' : 'poor'}">
                ${optimal ? '✓ Optimal viewing distance' : '⚠ Adjust viewing distance'}
            </p>
        `;
        
        assessmentResults.ergonomics.viewingDistance = distance;
        showNotification('Distance test completed');
    });
    
    document.getElementById('angleTestBtn').addEventListener('click', function() {
        // Simulate angle measurement
        const angle = Math.random() * 30 - 15; // -15 to +15 degrees
        const optimal = Math.abs(angle) <= 5;
        
        document.getElementById('angleResults').innerHTML = `
            <h4>Viewing Angle Results</h4>
            <p>Measured Angle: ${angle.toFixed(1)}°</p>
            <p class="${optimal ? 'good' : 'poor'}">
                ${optimal ? '✓ Optimal viewing angle' : '⚠ Adjust viewing angle'}
            </p>
        `;
        
        assessmentResults.ergonomics.viewingAngle = angle;
        showNotification('Angle test completed');
    });
    
    document.getElementById('lightingTestBtn').addEventListener('click', function() {
        // Simulate lighting assessment
        const lightingLevel = Math.random() * 500 + 200; // 200-700 lux
        const glare = Math.random() < 0.3; // 30% chance of glare
        
        let assessment = 'adequate';
        if (glare) assessment = 'glare';
        else if (lightingLevel < 300) assessment = 'dark';
        
        document.getElementById('lightingResults').innerHTML = `
            <h4>Lighting Assessment Results</h4>
            <p>Lighting Level: ${lightingLevel.toFixed(0)} lux</p>
            <p>Glare Detected: ${glare ? 'Yes' : 'No'}</p>
            <p class="${assessment === 'adequate' ? 'good' : 'poor'}">
                ${assessment === 'adequate' ? '✓ Adequate lighting conditions' : 
                  assessment === 'glare' ? '⚠ Glare detected - adjust lighting' : 
                  '⚠ Insufficient lighting - increase illumination'}
            </p>
        `;
        
        assessmentResults.ergonomics.lightingLevel = lightingLevel;
        assessmentResults.ergonomics.glare = glare;
        showNotification('Lighting assessment completed');
    });
    
    // Compliance check
    document.getElementById('runComplianceCheck').addEventListener('click', function() {
        const checklistItems = document.querySelectorAll('.compliance-item input[type="checkbox"]');
        const checkedItems = document.querySelectorAll('.compliance-item input[type="checkbox"]:checked');
        
        const complianceScore = (checkedItems.length / checklistItems.length) * 100;
        
        let complianceLevel = 'poor';
        if (complianceScore >= 80) complianceLevel = 'excellent';
        else if (complianceScore >= 60) complianceLevel = 'good';
        else if (complianceScore >= 40) complianceLevel = 'fair';
        
        document.getElementById('complianceResults').innerHTML = `
            <h4>ISO 9241 Compliance Results</h4>
            <p>Compliance Score: ${complianceScore.toFixed(1)}%</p>
            <p>Level: <span class="${complianceLevel}">${complianceLevel.toUpperCase()}</span></p>
            <div class="compliance-bar">
                <div class="compliance-fill" style="width: ${complianceScore}%"></div>
            </div>
            <p>Requirements Met: ${checkedItems.length}/${checklistItems.length}</p>
        `;
        
        assessmentResults.compliance.score = complianceScore;
        assessmentResults.compliance.level = complianceLevel;
        showNotification('Compliance check completed');
    });
    
    // Report generation
    document.getElementById('generateReportBtn').addEventListener('click', function() {
        hideAllSections();
        document.getElementById('resultsSection').style.display = 'block';
        
        generateReport();
    });
    
    function generateReport() {
        // Summary tab
        document.getElementById('assessmentSummary').innerHTML = `
            <p><strong>Display Type:</strong> ${currentAssessment.displayType}</p>
            <p><strong>Screen Size:</strong> ${currentAssessment.screenSize}"</p>
            <p><strong>Resolution:</strong> ${currentAssessment.resolution}</p>
            <p><strong>Environment:</strong> ${currentAssessment.environment}</p>
            <p><strong>Assessment Date:</strong> ${currentAssessment.startTime.toLocaleDateString()}</p>
        `;
        
        // Quality tab
        const quality = assessmentResults.quality;
        document.getElementById('qualityResults').innerHTML = `
            <h4>Display Quality Metrics</h4>
            ${quality.colorAccuracy ? `<p>Color Accuracy: ${quality.colorAccuracy}%</p>` : ''}
            ${quality.brightness ? `<p>Brightness: ${quality.brightness.toFixed(1)} cd/m²</p>` : ''}
            ${quality.contrast ? `<p>Contrast Ratio: ${quality.contrast.toFixed(0)}:1</p>` : ''}
            ${quality.responseTime ? `<p>Response Time: ${quality.responseTime.toFixed(1)}ms</p>` : ''}
            ${quality.deadPixels !== undefined ? `<p>Dead Pixels: ${quality.deadPixels}</p>` : ''}
        `;
        
        // Readability tab
        const readability = assessmentResults.readability;
        document.getElementById('readabilityAssessment').innerHTML = `
            <h4>Readability Assessment</h4>
            ${readability.fontSize ? `<p>Font Size: ${readability.fontSize}px</p>` : ''}
            ${readability.contrastRatio ? `<p>Contrast Ratio: ${readability.contrastRatio.toFixed(2)}:1</p>` : ''}
            ${readability.visualAngle ? `<p>Visual Angle: ${readability.visualAngle.toFixed(2)}°</p>` : ''}
            ${readability.readabilityScore ? `<p>Readability Score: ${readability.readabilityScore.toFixed(1)}/100</p>` : ''}
        `;
        
        // Ergonomics tab
        const ergonomics = assessmentResults.ergonomics;
        document.getElementById('ergonomicsEvaluation').innerHTML = `
            <h4>Ergonomic Evaluation</h4>
            ${ergonomics.viewingDistance ? `<p>Viewing Distance: ${ergonomics.viewingDistance.toFixed(1)} cm</p>` : ''}
            ${ergonomics.viewingAngle !== undefined ? `<p>Viewing Angle: ${ergonomics.viewingAngle.toFixed(1)}°</p>` : ''}
            ${ergonomics.lightingLevel ? `<p>Lighting Level: ${ergonomics.lightingLevel.toFixed(0)} lux</p>` : ''}
            ${ergonomics.glare !== undefined ? `<p>Glare Detected: ${ergonomics.glare ? 'Yes' : 'No'}</p>` : ''}
        `;
        
        // Compliance tab
        const compliance = assessmentResults.compliance;
        document.getElementById('complianceStatus').innerHTML = `
            <h4>Compliance Status</h4>
            ${compliance.score ? `<p>Compliance Score: ${compliance.score.toFixed(1)}%</p>` : ''}
            ${compliance.level ? `<p>Compliance Level: ${compliance.level}</p>` : ''}
        `;
    }
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabName + 'Tab').classList.add('active');
        });
    });
    
    // Notification system
    function showNotification(message) {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
});