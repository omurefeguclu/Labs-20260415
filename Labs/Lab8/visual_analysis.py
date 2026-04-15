import json
import math
from datetime import datetime
from typing import Dict, List, Tuple
import matplotlib.pyplot as plt
import numpy as np

class VisualDisplayAnalyzer:
    def __init__(self):
        self.assessment_data = {}
        self.analysis_results = {}
    
    def load_assessment_data(self, file_path: str):
        """Load visual display assessment data"""
        with open(file_path, 'r') as f:
            self.assessment_data = json.load(f)
    
    def analyze_display_quality(self) -> Dict[str, float]:
        """Analyze display quality metrics"""
        quality = self.assessment_data.get('quality', {})
        
        analysis = {}
        
        # Color accuracy analysis
        if 'colorAccuracy' in quality:
            color_acc = quality['colorAccuracy']
            analysis['color_quality'] = self._rate_color_accuracy(color_acc)
        
        # Brightness analysis
        if 'brightness' in quality:
            brightness = quality['brightness']
            analysis['brightness_quality'] = self._rate_brightness(brightness)
        
        # Contrast analysis
        if 'contrast' in quality:
            contrast = quality['contrast']
            analysis['contrast_quality'] = self._rate_contrast(contrast)
        
        # Response time analysis
        if 'responseTime' in quality:
            response_time = quality['responseTime']
            analysis['response_quality'] = self._rate_response_time(response_time)
        
        # Overall quality score
        quality_scores = [v for v in analysis.values() if isinstance(v, (int, float))]
        analysis['overall_quality'] = sum(quality_scores) / len(quality_scores) if quality_scores else 0
        
        return analysis
    
    def analyze_readability(self) -> Dict[str, float]:
        """Analyze readability metrics"""
        readability = self.assessment_data.get('readability', {})
        
        analysis = {}
        
        # Font size analysis
        if 'fontSize' in readability:
            font_size = readability['fontSize']
            analysis['font_size_score'] = self._rate_font_size(font_size)
        
        # Contrast ratio analysis
        if 'contrastRatio' in readability:
            contrast_ratio = readability['contrastRatio']
            analysis['contrast_score'] = self._rate_contrast_ratio(contrast_ratio)
        
        # Visual angle analysis
        if 'visualAngle' in readability:
            visual_angle = readability['visualAngle']
            analysis['visual_angle_score'] = self._rate_visual_angle(visual_angle)
        
        # Overall readability score
        readability_scores = [v for v in analysis.values() if isinstance(v, (int, float))]
        analysis['overall_readability'] = sum(readability_scores) / len(readability_scores) if readability_scores else 0
        
        return analysis
    
    def analyze_ergonomics(self) -> Dict[str, float]:
        """Analyze ergonomic factors"""
        ergonomics = self.assessment_data.get('ergonomics', {})
        
        analysis = {}
        
        # Viewing distance analysis
        if 'viewingDistance' in ergonomics:
            distance = ergonomics['viewingDistance']
            analysis['distance_score'] = self._rate_viewing_distance(distance)
        
        # Viewing angle analysis
        if 'viewingAngle' in ergonomics:
            angle = ergonomics['viewingAngle']
            analysis['angle_score'] = self._rate_viewing_angle(angle)
        
        # Lighting analysis
        if 'lightingLevel' in ergonomics:
            lighting = ergonomics['lightingLevel']
            glare = ergonomics.get('glare', False)
            analysis['lighting_score'] = self._rate_lighting(lighting, glare)
        
        # Overall ergonomics score
        ergonomics_scores = [v for v in analysis.values() if isinstance(v, (int, float))]
        analysis['overall_ergonomics'] = sum(ergonomics_scores) / len(ergonomics_scores) if ergonomics_scores else 0
        
        return analysis
    
    def analyze_compliance(self) -> Dict[str, float]:
        """Analyze ISO 9241 compliance"""
        compliance = self.assessment_data.get('compliance', {})
        
        analysis = {}
        
        if 'score' in compliance:
            score = compliance['score']
            analysis['compliance_score'] = score
            analysis['compliance_level'] = self._rate_compliance(score)
        
        return analysis
    
    def _rate_color_accuracy(self, accuracy: float) -> float:
        """Rate color accuracy (0-100)"""
        if accuracy >= 95:
            return 100
        elif accuracy >= 90:
            return 80
        elif accuracy >= 85:
            return 60
        elif accuracy >= 80:
            return 40
        else:
            return 20
    
    def _rate_brightness(self, brightness: float) -> float:
        """Rate brightness (0-100)"""
        if 200 <= brightness <= 300:
            return 100
        elif 150 <= brightness <= 400:
            return 80
        elif 100 <= brightness <= 500:
            return 60
        else:
            return 40
    
    def _rate_contrast(self, contrast: float) -> float:
        """Rate contrast ratio (0-100)"""
        if contrast >= 1000:
            return 100
        elif contrast >= 800:
            return 80
        elif contrast >= 500:
            return 60
        elif contrast >= 300:
            return 40
        else:
            return 20
    
    def _rate_response_time(self, response_time: float) -> float:
        """Rate response time (0-100)"""
        if response_time <= 2:
            return 100
        elif response_time <= 5:
            return 80
        elif response_time <= 10:
            return 60
        elif response_time <= 16:
            return 40
        else:
            return 20
    
    def _rate_font_size(self, font_size: int) -> float:
        """Rate font size (0-100)"""
        if font_size >= 16:
            return 100
        elif font_size >= 14:
            return 80
        elif font_size >= 12:
            return 60
        elif font_size >= 10:
            return 40
        else:
            return 20
    
    def _rate_contrast_ratio(self, contrast_ratio: float) -> float:
        """Rate contrast ratio for readability (0-100)"""
        if contrast_ratio >= 7:
            return 100
        elif contrast_ratio >= 4.5:
            return 80
        elif contrast_ratio >= 3:
            return 60
        elif contrast_ratio >= 2:
            return 40
        else:
            return 20
    
    def _rate_visual_angle(self, visual_angle: float) -> float:
        """Rate visual angle (0-100)"""
        if visual_angle >= 0.3:
            return 100
        elif visual_angle >= 0.2:
            return 80
        elif visual_angle >= 0.15:
            return 60
        elif visual_angle >= 0.1:
            return 40
        else:
            return 20
    
    def _rate_viewing_distance(self, distance: float) -> float:
        """Rate viewing distance in cm (0-100)"""
        if 50 <= distance <= 70:
            return 100
        elif 40 <= distance <= 80:
            return 80
        elif 30 <= distance <= 90:
            return 60
        else:
            return 40
    
    def _rate_viewing_angle(self, angle: float) -> float:
        """Rate viewing angle in degrees (0-100)"""
        if abs(angle) <= 5:
            return 100
        elif abs(angle) <= 10:
            return 80
        elif abs(angle) <= 15:
            return 60
        elif abs(angle) <= 20:
            return 40
        else:
            return 20
    
    def _rate_lighting(self, lighting: float, glare: bool) -> float:
        """Rate lighting conditions (0-100)"""
        if glare:
            return 30  # Glare significantly reduces score
        
        if 300 <= lighting <= 500:
            return 100
        elif 200 <= lighting <= 700:
            return 80
        elif 100 <= lighting <= 1000:
            return 60
        else:
            return 40
    
    def _rate_compliance(self, score: float) -> str:
        """Rate compliance level"""
        if score >= 80:
            return "Excellent"
        elif score >= 60:
            return "Good"
        elif score >= 40:
            return "Fair"
        else:
            return "Poor"
    
    def generate_comprehensive_report(self) -> Dict:
        """Generate comprehensive visual display analysis report"""
        report = {
            'assessment_info': {
                'display_type': self.assessment_data.get('displayType', 'Unknown'),
                'screen_size': self.assessment_data.get('screenSize', 'Unknown'),
                'resolution': self.assessment_data.get('resolution', 'Unknown'),
                'environment': self.assessment_data.get('environment', 'Unknown'),
                'assessment_date': self.assessment_data.get('startTime', datetime.now().isoformat())
            },
            'quality_analysis': self.analyze_display_quality(),
            'readability_analysis': self.analyze_readability(),
            'ergonomics_analysis': self.analyze_ergonomics(),
            'compliance_analysis': self.analyze_compliance(),
            'recommendations': self.generate_recommendations(),
            'generated_at': datetime.now().isoformat()
        }
        
        # Calculate overall score
        analyses = [report['quality_analysis'], report['readability_analysis'], 
                   report['ergonomics_analysis'], report['compliance_analysis']]
        
        overall_scores = []
        for analysis in analyses:
            for key, value in analysis.items():
                if key.startswith('overall_') or key == 'compliance_score':
                    overall_scores.append(value)
        
        report['overall_score'] = sum(overall_scores) / len(overall_scores) if overall_scores else 0
        
        return report
    
    def generate_recommendations(self) -> List[str]:
        """Generate recommendations based on analysis"""
        recommendations = []
        
        # Quality recommendations
        quality = self.analyze_display_quality()
        if quality.get('overall_quality', 0) < 70:
            recommendations.append("Consider display calibration for improved color accuracy and brightness")
        
        # Readability recommendations
        readability = self.analyze_readability()
        if readability.get('overall_readability', 0) < 70:
            recommendations.append("Increase font size and improve contrast ratio for better readability")
        
        # Ergonomics recommendations
        ergonomics = self.analyze_ergonomics()
        if ergonomics.get('overall_ergonomics', 0) < 70:
            recommendations.append("Adjust viewing distance, angle, and lighting conditions for optimal ergonomics")
        
        # Compliance recommendations
        compliance = self.analyze_compliance()
        if compliance.get('compliance_score', 0) < 80:
            recommendations.append("Address ISO 9241 compliance issues to meet visual display standards")
        
        if not recommendations:
            recommendations.append("Visual display meets acceptable standards - continue monitoring")
        
        return recommendations
    
    def save_report(self, file_path: str = 'visual_display_report.json'):
        """Save comprehensive report to file"""
        report = self.generate_comprehensive_report()
        
        with open(file_path, 'w') as f:
            json.dump(report, f, indent=2, default=str)
        
        print(f"Visual display report saved: {file_path}")
        return report
    
    def visualize_analysis(self, save_path: str = 'visual_analysis.png'):
        """Create visualizations of the analysis"""
        report = self.generate_comprehensive_report()
        
        fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(14, 10))
        
        # Overall scores
        categories = ['Quality', 'Readability', 'Ergonomics', 'Compliance']
        scores = [
            report['quality_analysis'].get('overall_quality', 0),
            report['readability_analysis'].get('overall_readability', 0),
            report['ergonomics_analysis'].get('overall_ergonomics', 0),
            report['compliance_analysis'].get('compliance_score', 0)
        ]
        
        bars = ax1.bar(categories, scores, color=['blue', 'green', 'orange', 'red'])
        ax1.set_ylim(0, 100)
        ax1.set_title('Visual Display Analysis Scores')
        ax1.set_ylabel('Score (%)')
        
        # Add value labels on bars
        for bar, score in zip(bars, scores):
            ax1.text(bar.get_x() + bar.get_width()/2, bar.get_y() + score + 1, 
                    f'{score:.1f}', ha='center', va='bottom')
        
        # Quality metrics
        quality_metrics = ['Color', 'Brightness', 'Contrast', 'Response']
        quality_scores = [
            report['quality_analysis'].get('color_quality', 0),
            report['quality_analysis'].get('brightness_quality', 0),
            report['quality_analysis'].get('contrast_quality', 0),
            report['quality_analysis'].get('response_quality', 0)
        ]
        
        ax2.bar(quality_metrics, quality_scores, color='lightblue')
        ax2.set_ylim(0, 100)
        ax2.set_title('Display Quality Metrics')
        ax2.set_ylabel('Quality Score')
        
        # Readability metrics
        readability_metrics = ['Font Size', 'Contrast', 'Visual Angle']
        readability_scores = [
            report['readability_analysis'].get('font_size_score', 0),
            report['readability_analysis'].get('contrast_score', 0),
            report['readability_analysis'].get('visual_angle_score', 0)
        ]
        
        ax3.bar(readability_metrics, readability_scores, color='lightgreen')
        ax3.set_ylim(0, 100)
        ax3.set_title('Readability Metrics')
        ax3.set_ylabel('Readability Score')
        
        # Ergonomics metrics
        ergonomics_metrics = ['Distance', 'Angle', 'Lighting']
        ergonomics_scores = [
            report['ergonomics_analysis'].get('distance_score', 0),
            report['ergonomics_analysis'].get('angle_score', 0),
            report['ergonomics_analysis'].get('lighting_score', 0)
        ]
        
        ax4.bar(ergonomics_metrics, ergonomics_scores, color='lightcoral')
        ax4.set_ylim(0, 100)
        ax4.set_title('Ergonomics Metrics')
        ax4.set_ylabel('Ergonomics Score')
        
        plt.tight_layout()
        plt.savefig(save_path, dpi=300, bbox_inches='tight')
        plt.show()
        
        print(f"Analysis visualization saved: {save_path}")

# Example usage
if __name__ == "__main__":
    analyzer = VisualDisplayAnalyzer()
    
    # Simulate assessment data
    assessment_data = {
        'displayType': 'LED',
        'screenSize': 24,
        'resolution': 'fhd',
        'environment': 'office',
        'startTime': datetime.now().isoformat(),
        'quality': {
            'colorAccuracy': 92.5,
            'brightness': 225.0,
            'contrast': 950.0,
            'responseTime': 3.2,
            'deadPixels': 0
        },
        'readability': {
            'fontSize': 16,
            'contrastRatio': 5.8,
            'visualAngle': 0.25,
            'readabilityScore': 85.0
        },
        'ergonomics': {
            'viewingDistance': 60.0,
            'viewingAngle': 2.5,
            'lightingLevel': 350.0,
            'glare': False
        },
        'compliance': {
            'score': 85.0,
            'level': 'Good'
        }
    }
    
    analyzer.assessment_data = assessment_data
    report = analyzer.save_report()
    
    print("Overall Score:", report.get('overall_score', 0))
    print("Recommendations:")
    for rec in report.get('recommendations', []):
        print(f"  - {rec}")
    
    # Visualize results
    analyzer.visualize_analysis()
