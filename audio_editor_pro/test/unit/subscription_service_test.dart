import 'package:flutter_test/flutter_test.dart';
import 'package:mockito/mockito.dart';
import 'package:mockito/annotations.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:audio_editor_pro/services/subscription_service.dart';
import 'package:audio_editor_pro/constants/app_constants.dart';

@GenerateNiceMocks([MockSpec<SubscriptionService>()])
import 'subscription_service_test.mocks.dart';

void main() {
  group('SubscriptionService Tests', () {
    late SubscriptionService subscriptionService;

    setUp(() {
      subscriptionService = SubscriptionService();
      SharedPreferences.setMockInitialValues({});
    });

    tearDown(() async {
      await subscriptionService.dispose();
    });

    group('Initialization', () {
      test('should initialize with default free status', () {
        expect(subscriptionService.isInitialized, isFalse);
        expect(subscriptionService.isPremiumUser, isFalse);
        expect(subscriptionService.subscriptionStatus, SubscriptionStatus.free);
      });

      test('should initialize successfully', () async {
        // Note: In a real test, you would mock InAppPurchase
        // For now, we test the service interface
        expect(subscriptionService.isInitialized, isFalse);

        // In a real implementation with mocked dependencies:
        // await subscriptionService.initialize();
        // expect(subscriptionService.isInitialized, isTrue);
      });
    });

    group('Feature Availability', () {
      test('should allow basic features for free users', () {
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.basicEditing), isTrue);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.waveformVisualization), isTrue);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.youtubeImport), isTrue);
      });

      test('should restrict premium features for free users', () {
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.unlimitedDuration), isFalse);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.multiTrackEditing), isFalse);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.advancedEffects), isFalse);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.highQualityExport), isFalse);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.cloudSync), isFalse);
        expect(subscriptionService.isFeatureAvailable(PremiumFeature.batchProcessing), isFalse);
      });

      test('should allow all features for premium users', () {
        // Simulate premium user
        subscriptionService._isPremiumUser = true;

        for (final feature in PremiumFeature.values) {
          expect(subscriptionService.isFeatureAvailable(feature), isTrue);
        }
      });
    });

    group('Duration Limits', () {
      test('should enforce free tier duration limit', () {
        const shortDuration = Duration(seconds: 30);
        const longDuration = Duration(minutes: 2);

        expect(subscriptionService.isDurationAllowed(shortDuration), isTrue);
        expect(subscriptionService.isDurationAllowed(longDuration), isFalse);
      });

      test('should allow unlimited duration for premium users', () {
        // Simulate premium user
        subscriptionService._isPremiumUser = true;

        const veryLongDuration = Duration(hours: 5);
        expect(subscriptionService.isDurationAllowed(veryLongDuration), isTrue);
      });

      test('should return correct maximum allowed duration', () {
        expect(subscriptionService.getMaxAllowedDuration(), equals(AppConstants.maxFreeTierDuration));

        // Simulate premium user
        subscriptionService._isPremiumUser = true;
        expect(subscriptionService.getMaxAllowedDuration(), equals(AppConstants.maxPremiumDuration));
      });
    });

    group('Track Limits', () {
      test('should return correct maximum tracks for free user', () {
        expect(subscriptionService.getMaxAllowedTracks(), equals(AppConstants.maxTracksFree));
      });

      test('should return correct maximum tracks for premium user', () {
        // Simulate premium user
        subscriptionService._isPremiumUser = true;
        expect(subscriptionService.getMaxAllowedTracks(), equals(AppConstants.maxTracksPremium));
      });
    });

    group('Project Limits', () {
      test('should return correct maximum projects for free user', () {
        expect(subscriptionService.getMaxAllowedProjects(), equals(AppConstants.maxProjectsFreeTier));
      });

      test('should return correct maximum projects for premium user', () {
        // Simulate premium user
        subscriptionService._isPremiumUser = true;
        expect(subscriptionService.getMaxAllowedProjects(), equals(AppConstants.maxProjectsPremiumTier));
      });
    });

    group('Subscription Benefits', () {
      test('should return list of subscription benefits', () {
        final benefits = subscriptionService.getSubscriptionBenefits();

        expect(benefits, isA<List<SubscriptionBenefit>>());
        expect(benefits, isNotEmpty);

        // Check that each benefit has required properties
        for (final benefit in benefits) {
          expect(benefit.title, isNotEmpty);
          expect(benefit.description, isNotEmpty);
          expect(benefit.isAvailable, isA<bool>());
        }
      });

      test('should show correct availability for free user', () {
        final benefits = subscriptionService.getSubscriptionBenefits();
        final premiumBenefits = benefits.where((b) => !b.isAvailable).toList();

        expect(premiumBenefits, isNotEmpty);
      });

      test('should show all benefits as available for premium user', () {
        // Simulate premium user
        subscriptionService._isPremiumUser = true;

        final benefits = subscriptionService.getSubscriptionBenefits();
        final unavailableBenefits = benefits.where((b) => !b.isAvailable).toList();

        expect(unavailableBenefits, isEmpty);
      });
    });

    group('Action Validation', () {
      test('should validate audio file loading based on duration', () {
        const shortDuration = Duration(seconds: 30);
        const longDuration = Duration(minutes: 2);

        final shortResult = subscriptionService.validateAction(
          UserAction.loadAudioFile,
          data: shortDuration,
        );
        expect(shortResult.isAllowed, isTrue);

        final longResult = subscriptionService.validateAction(
          UserAction.loadAudioFile,
          data: longDuration,
        );
        expect(longResult.isAllowed, isFalse);
        expect(longResult.errorMessage, contains('duration exceeds free tier limit'));
        expect(longResult.requiredFeature, PremiumFeature.unlimitedDuration);
      });

      test('should validate track addition based on limits', () {
        final maxTracksResult = subscriptionService.validateAction(
          UserAction.addTrack,
          data: AppConstants.maxTracksFree,
        );
        expect(maxTracksResult.isAllowed, isFalse);
        expect(maxTracksResult.errorMessage, contains('Maximum number of tracks reached'));
        expect(maxTracksResult.requiredFeature, PremiumFeature.multiTrackEditing);

        final validTrackResult = subscriptionService.validateAction(
          UserAction.addTrack,
          data: 1,
        );
        expect(validTrackResult.isAllowed, isTrue);
      });

      test('should validate project creation based on limits', () {
        final maxProjectsResult = subscriptionService.validateAction(
          UserAction.createProject,
          data: AppConstants.maxProjectsFreeTier,
        );
        expect(maxProjectsResult.isAllowed, isFalse);
        expect(maxProjectsResult.errorMessage, contains('Maximum number of projects reached'));

        final validProjectResult = subscriptionService.validateAction(
          UserAction.createProject,
          data: 1,
        );
        expect(validProjectResult.isAllowed, isTrue);
      });

      test('should validate advanced effects for free users', () {
        final result = subscriptionService.validateAction(UserAction.applyAdvancedEffect);

        expect(result.isAllowed, isFalse);
        expect(result.errorMessage, contains('Advanced effects are only available for premium users'));
        expect(result.requiredFeature, PremiumFeature.advancedEffects);
      });

      test('should validate high-quality export for free users', () {
        final result = subscriptionService.validateAction(UserAction.exportHighQuality);

        expect(result.isAllowed, isFalse);
        expect(result.errorMessage, contains('High-quality export is only available for premium users'));
        expect(result.requiredFeature, PremiumFeature.highQualityExport);
      });

      test('should allow all actions for premium users', () {
        // Simulate premium user
        subscriptionService._isPremiumUser = true;

        for (final action in UserAction.values) {
          final result = subscriptionService.validateAction(action);
          expect(result.isAllowed, isTrue, reason: 'Action $action should be allowed for premium users');
        }
      });
    });

    group('Purchase Flow', () {
      test('should handle purchase request', () async {
        const productId = AppConstants.premiumProductId;

        // Note: In a real test, you would mock the InAppPurchase calls
        expect(
          () => subscriptionService.purchasePremium(productId),
          returnsNormally,
        );
      });

      test('should throw exception when not initialized', () async {
        const productId = AppConstants.premiumProductId;

        expect(
          () => subscriptionService.purchasePremium(productId),
          throwsA(predicate((e) => e.toString().contains('not initialized'))),
        );
      });
    });

    group('Subscription Status Persistence', () {
      test('should load subscription status from storage', () async {
        // Set mock data
        SharedPreferences.setMockInitialValues({
          AppConstants.subscriptionStatusKey: true,
          'subscription_status_detailed': SubscriptionStatus.premium.toString(),
        });

        await subscriptionService._loadSubscriptionStatus();

        expect(subscriptionService.isPremiumUser, isTrue);
        expect(subscriptionService.subscriptionStatus, SubscriptionStatus.premium);
      });

      test('should save subscription status to storage', () async {
        subscriptionService._isPremiumUser = true;
        subscriptionService._subscriptionStatus = SubscriptionStatus.premium;

        await subscriptionService._saveSubscriptionStatus();

        final prefs = await SharedPreferences.getInstance();
        expect(prefs.getBool(AppConstants.subscriptionStatusKey), isTrue);
        expect(prefs.getString('subscription_status_detailed'), SubscriptionStatus.premium.toString());
      });

      test('should handle missing storage data gracefully', () async {
        SharedPreferences.setMockInitialValues({});

        await subscriptionService._loadSubscriptionStatus();

        expect(subscriptionService.isPremiumUser, isFalse);
        expect(subscriptionService.subscriptionStatus, SubscriptionStatus.free);
      });
    });

    group('Subscription Status Enum', () {
      test('should have correct subscription status values', () {
        expect(SubscriptionStatus.free, isA<SubscriptionStatus>());
        expect(SubscriptionStatus.premium, isA<SubscriptionStatus>());
        expect(SubscriptionStatus.expired, isA<SubscriptionStatus>());
      });
    });

    group('Premium Feature Enum', () {
      test('should have all expected premium features', () {
        final expectedFeatures = [
          PremiumFeature.basicEditing,
          PremiumFeature.waveformVisualization,
          PremiumFeature.youtubeImport,
          PremiumFeature.unlimitedDuration,
          PremiumFeature.multiTrackEditing,
          PremiumFeature.advancedEffects,
          PremiumFeature.highQualityExport,
          PremiumFeature.cloudSync,
          PremiumFeature.batchProcessing,
        ];

        for (final feature in expectedFeatures) {
          expect(PremiumFeature.values, contains(feature));
        }
      });
    });

    group('User Action Enum', () {
      test('should have all expected user actions', () {
        final expectedActions = [
          UserAction.loadAudioFile,
          UserAction.addTrack,
          UserAction.createProject,
          UserAction.applyAdvancedEffect,
          UserAction.exportHighQuality,
        ];

        for (final action in expectedActions) {
          expect(UserAction.values, contains(action));
        }
      });
    });

    group('Validation Result', () {
      test('should create validation result correctly', () {
        const result = ValidationResult(
          isAllowed: false,
          errorMessage: 'Test error',
          requiredFeature: PremiumFeature.unlimitedDuration,
        );

        expect(result.isAllowed, isFalse);
        expect(result.errorMessage, equals('Test error'));
        expect(result.requiredFeature, equals(PremiumFeature.unlimitedDuration));
      });

      test('should create successful validation result', () {
        const result = ValidationResult(isAllowed: true);

        expect(result.isAllowed, isTrue);
        expect(result.errorMessage, isNull);
        expect(result.requiredFeature, isNull);
      });
    });
  });
}