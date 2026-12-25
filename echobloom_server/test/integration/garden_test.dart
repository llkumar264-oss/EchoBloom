import 'package:test/test.dart';
import 'test_tools/serverpod_test_tools.dart';

void main() {
  withServerpod('Public garden', (session, endpoints) {
    test('Two people can plant a hybrid and follow its lineage', () async {
      final garden = endpoints.garden;
      final parent = await garden.plant(session, 'Applause', 'Ria', 'Sample', [
        8,
        55,
        88,
        24,
        3242,
      ]);
      final child = await garden.plant(session, 'Duet', 'Aman', 'Microphone', [
        68,
        65,
        11,
        28,
        2223,
      ], parentId: parent.id);
      expect(child.signature, [29, 65, 88, 28, 102726]);
      expect(child.parentId, parent.id);
      expect((await garden.latest(session)).first.id, child.id);
      expect(
        (await garden.latest(session, before: child.id)).first.id,
        parent.id,
      );
      expect((await garden.find(session, parent.id!))?.title, 'Applause');
    });
    test(
      'Invalid measurements, markup and missing parents are rejected',
      () async {
        final garden = endpoints.garden;
        for (final v in [
          [101, 0, 0, 0, 1],
          [20, 1, 1, 2],
          [-1, 1, 1, 1, 3],
        ]) {
          await expectLater(
            garden.plant(session, 'Sun', 'May', 'Sample', v),
            throwsA(anything),
          );
        }
        await expectLater(
          garden.plant(session, '<b>', 'May', 'Sample', [1, 1, 1, 1, 1]),
          throwsA(anything),
        );
        await expectLater(
          garden.plant(session, 'Sky', 'May', 'Sample', [
            1,
            1,
            1,
            1,
            1,
          ], parentId: -1),
          throwsA(anything),
        );
      },
    );
  }, ephemeralDatabase: false);
}
