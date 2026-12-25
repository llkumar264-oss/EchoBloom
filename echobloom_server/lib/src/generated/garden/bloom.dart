/* AUTOMATICALLY GENERATED CODE DO NOT MODIFY */
/*   To generate run: "serverpod generate"    */

// ignore_for_file: implementation_imports
// ignore_for_file: library_private_types_in_public_api
// ignore_for_file: non_constant_identifier_names
// ignore_for_file: public_member_api_docs
// ignore_for_file: type_literal_in_constant_pattern
// ignore_for_file: use_super_parameters
// ignore_for_file: invalid_use_of_internal_member

// ignore_for_file: no_leading_underscores_for_library_prefixes
import 'dart:async' as _ida;
import 'package:echobloom_server/src/generated/protocol.dart' as _isbixuua;
import 'package:serverpod/serverpod.dart' as _is;

abstract class Bloom implements _is.TableRow<int?>, _is.ProtocolSerialization {
  Bloom._({
    this.id,
    required this.title,
    required this.artist,
    required this.source,
    required this.signature,
    this.parentId,
    required this.created,
  });

  factory Bloom({
    int? id,
    required String title,
    required String artist,
    required String source,
    required List<int> signature,
    int? parentId,
    required DateTime created,
  }) = _BloomImpl;

  factory Bloom.fromJson(Map<String, dynamic> jsonSerialization) {
    return Bloom(
      id: jsonSerialization['id'] as int?,
      title: jsonSerialization['title'] as String,
      artist: jsonSerialization['artist'] as String,
      source: jsonSerialization['source'] as String,
      signature: _isbixuua.Protocol().deserialize<List<int>>(
        jsonSerialization['signature'],
      ),
      parentId: jsonSerialization['parentId'] as int?,
      created: _is.DateTimeJsonExtension.fromJson(jsonSerialization['created']),
    );
  }

  static final t = BloomTable();

  static const db = BloomRepository._();

  @override
  int? id;

  String title;

  String artist;

  String source;

  List<int> signature;

  int? parentId;

  DateTime created;

  @override
  _is.Table<int?> get table => t;

  /// Returns a shallow copy of this [Bloom]
  /// with some or all fields replaced by the given arguments.
  @_is.useResult
  Bloom copyWith({
    int? id,
    String? title,
    String? artist,
    String? source,
    List<int>? signature,
    int? parentId,
    DateTime? created,
  });
  @override
  Map<String, dynamic> toJson() {
    return {
      '__className__': 'Bloom',
      if (id != null) 'id': id,
      'title': title,
      'artist': artist,
      'source': source,
      'signature': signature.toJson(),
      if (parentId != null) 'parentId': parentId,
      'created': created.toJson(),
    };
  }

  @override
  Map<String, dynamic> toJsonForProtocol() {
    return {
      '__className__': 'Bloom',
      if (id != null) 'id': id,
      'title': title,
      'artist': artist,
      'source': source,
      'signature': signature.toJson(),
      if (parentId != null) 'parentId': parentId,
      'created': created.toJson(),
    };
  }

  static BloomInclude include() {
    return BloomInclude._();
  }

  static BloomIncludeList includeList({
    _is.WhereExpressionBuilder<BloomTable>? where,
    int? limit,
    int? offset,
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    BloomInclude? include,
  }) {
    return BloomIncludeList._(
      where: where,
      limit: limit,
      offset: offset,
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      include: include,
    );
  }

  @override
  String toString() {
    return _is.SerializationManager.encode(this);
  }
}

class _Undefined {}

class _BloomImpl extends Bloom {
  _BloomImpl({
    int? id,
    required String title,
    required String artist,
    required String source,
    required List<int> signature,
    int? parentId,
    required DateTime created,
  }) : super._(
         id: id,
         title: title,
         artist: artist,
         source: source,
         signature: signature,
         parentId: parentId,
         created: created,
       );

  /// Returns a shallow copy of this [Bloom]
  /// with some or all fields replaced by the given arguments.
  @_is.useResult
  @override
  Bloom copyWith({
    Object? id = _Undefined,
    String? title,
    String? artist,
    String? source,
    List<int>? signature,
    Object? parentId = _Undefined,
    DateTime? created,
  }) {
    return Bloom(
      id: id is int? ? id : this.id,
      title: title ?? this.title,
      artist: artist ?? this.artist,
      source: source ?? this.source,
      signature: signature ?? this.signature.map((e0) => e0).toList(),
      parentId: parentId is int? ? parentId : this.parentId,
      created: created ?? this.created,
    );
  }
}

class BloomUpdateTable extends _is.UpdateTable<BloomTable> {
  BloomUpdateTable(super.table);

  _is.ColumnValue<String, String> title(String value) => _is.ColumnValue(
    table.title,
    value,
  );

  _is.ColumnValue<String, String> artist(String value) => _is.ColumnValue(
    table.artist,
    value,
  );

  _is.ColumnValue<String, String> source(String value) => _is.ColumnValue(
    table.source,
    value,
  );

  _is.ColumnValue<List<int>, List<int>> signature(List<int> value) =>
      _is.ColumnValue(
        table.signature,
        value,
      );

  _is.ColumnValue<int, int> parentId(int? value) => _is.ColumnValue(
    table.parentId,
    value,
  );

  _is.ColumnValue<DateTime, DateTime> created(DateTime value) =>
      _is.ColumnValue(
        table.created,
        value,
      );
}

class BloomTable extends _is.Table<int?> {
  BloomTable({super.tableRelation}) : super(tableName: 'bloom') {
    updateTable = BloomUpdateTable(this);
    title = _is.ColumnString(
      'title',
      this,
    );
    artist = _is.ColumnString(
      'artist',
      this,
    );
    source = _is.ColumnString(
      'source',
      this,
    );
    signature = _is.ColumnSerializable<List<int>>(
      'signature',
      this,
    );
    parentId = _is.ColumnInt(
      'parentId',
      this,
    );
    created = _is.ColumnDateTime(
      'created',
      this,
    );
  }

  late final BloomUpdateTable updateTable;

  late final _is.ColumnString title;

  late final _is.ColumnString artist;

  late final _is.ColumnString source;

  late final _is.ColumnSerializable<List<int>> signature;

  late final _is.ColumnInt parentId;

  late final _is.ColumnDateTime created;

  @override
  List<_is.Column> get columns => [
    id,
    title,
    artist,
    source,
    signature,
    parentId,
    created,
  ];
}

class BloomInclude extends _is.IncludeObject {
  BloomInclude._();

  @override
  Map<String, _is.Include?> get includes => {};

  @override
  _is.Table<int?> get table => Bloom.t;
}

class BloomIncludeList extends _is.IncludeList {
  BloomIncludeList._({
    _is.WhereExpressionBuilder<BloomTable>? where,
    super.limit,
    super.offset,
    super.orderBy,
    super.orderByList,
    super.include,
  }) {
    super.where = where?.call(Bloom.t);
  }

  @override
  Map<String, _is.Include?> get includes => include?.includes ?? {};

  @override
  _is.Table<int?> get table => Bloom.t;
}

class BloomRepository {
  const BloomRepository._();

  /// Returns a list of [Bloom]s matching the given query parameters.
  ///
  /// Use [where] to specify which items to include in the return value.
  /// If none is specified, all items will be returned.
  ///
  /// To specify the order of the items use [orderBy] or [orderByList]
  /// when sorting by multiple columns.
  ///
  /// The maximum number of items can be set by [limit]. If no limit is set,
  /// all items matching the query will be returned.
  ///
  /// [offset] defines how many items to skip, after which [limit] (or all)
  /// items are read from the database.
  ///
  /// ```dart
  /// var persons = await Persons.db.find(
  ///   session,
  ///   where: (t) => t.lastName.equals('Jones'),
  ///   orderBy: (t) => t.firstName,
  ///   limit: 100,
  /// );
  /// ```
  Future<List<Bloom>> find(
    _is.DatabaseSession session, {
    _is.WhereExpressionBuilder<BloomTable>? where,
    int? limit,
    int? offset,
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    _is.Transaction? transaction,
    _is.LockMode? lockMode,
    _is.LockBehavior? lockBehavior,
  }) async {
    return session.db.find<Bloom>(
      where: where?.call(Bloom.t),
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      limit: limit,
      offset: offset,
      transaction: transaction,
      lockMode: lockMode,
      lockBehavior: lockBehavior,
    );
  }

  /// Emits [Bloom]s matching the given query parameters every time the
  /// source tables are modified.
  ///
  /// Use [where] to specify which items to include in the return value.
  /// If none is specified, all items will be returned.
  ///
  /// To specify the order of the items use [orderBy] or [orderByList]
  /// when sorting by multiple columns.
  ///
  /// The maximum number of items can be set by [limit]. If no limit is set,
  /// all items matching the query will be returned.
  ///
  /// [offset] defines how many items to skip, after which [limit] (or all)
  /// items are read from the database.
  ///
  /// Use [throttle] to specify the minimum interval between queries. It can
  /// also be set to `null`, in which case the stream will only be throttled
  /// when its subscription is paused.
  ///
  /// Source tables are collected from the queried table, [where], [orderBy],
  /// [orderByList], and the [include] graph. [alsoTriggerOnTables] is added
  /// to that set. Pass [Table] instances such as `Bloom.t`.
  ///
  /// Raw [Expression] SQL is not inspected. Tables referenced only in raw
  /// SQL must be passed via [alsoTriggerOnTables].
  ///
  /// The stream always reads committed state and never joins an ambient
  /// [Transaction]. Emissions for a write fire after that write commits.
  ///
  /// Currently only supported on SQLite. Calling this method on PostgreSQL
  /// throws an [UnsupportedError].
  ///
  /// ```dart
  /// var subscription = Persons.db.watch(
  ///   session,
  ///   where: (t) => t.lastName.equals('Jones'),
  ///   orderBy: (t) => t.firstName,
  ///   limit: 100,
  /// ).listen((persons) {
  ///   // Handle the latest matching rows.
  /// });
  /// ```
  _ida.Stream<List<Bloom>> watch(
    _is.DatabaseSession session, {
    _is.WhereExpressionBuilder<BloomTable>? where,
    int? limit,
    int? offset,
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    Duration? throttle = const Duration(milliseconds: 30),
    Iterable<_is.Table>? alsoTriggerOnTables,
  }) {
    return session.db.watch<Bloom>(
      where: where?.call(Bloom.t),
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      limit: limit,
      offset: offset,
      throttle: throttle,
      alsoTriggerOnTables: alsoTriggerOnTables,
    );
  }

  /// Returns the first matching [Bloom] matching the given query parameters.
  ///
  /// Use [where] to specify which items to include in the return value.
  /// If none is specified, all items will be returned.
  ///
  /// To specify the order use [orderBy] or [orderByList]
  /// when sorting by multiple columns.
  ///
  /// [offset] defines how many items to skip, after which the next one will be picked.
  ///
  /// ```dart
  /// var youngestPerson = await Persons.db.findFirstRow(
  ///   session,
  ///   where: (t) => t.lastName.equals('Jones'),
  ///   orderBy: (t) => t.age,
  /// );
  /// ```
  Future<Bloom?> findFirstRow(
    _is.DatabaseSession session, {
    _is.WhereExpressionBuilder<BloomTable>? where,
    int? offset,
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    _is.Transaction? transaction,
    _is.LockMode? lockMode,
    _is.LockBehavior? lockBehavior,
  }) async {
    return session.db.findFirstRow<Bloom>(
      where: where?.call(Bloom.t),
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      offset: offset,
      transaction: transaction,
      lockMode: lockMode,
      lockBehavior: lockBehavior,
    );
  }

  /// Finds a single [Bloom] by its [id] or null if no such row exists.
  Future<Bloom?> findById(
    _is.DatabaseSession session,
    int id, {
    _is.Transaction? transaction,
    _is.LockMode? lockMode,
    _is.LockBehavior? lockBehavior,
  }) async {
    return session.db.findById<Bloom>(
      id,
      transaction: transaction,
      lockMode: lockMode,
      lockBehavior: lockBehavior,
    );
  }

  /// Inserts all [Bloom]s in the list and returns the inserted rows.
  ///
  /// The returned [Bloom]s will have their `id` fields set.
  ///
  /// This is an atomic operation, meaning that if one of the rows fails to
  /// insert, none of the rows will be inserted.
  ///
  /// If [ignoreConflicts] is set to `true`, rows that conflict with existing
  /// rows are silently skipped, and only the successfully inserted rows are
  /// returned.
  ///
  /// If [noReturn] is set to `true`, the inserted rows are not read back from
  /// the database and an empty list is returned. This avoids the overhead of
  /// transferring and deserializing the rows when the result is not needed.
  Future<List<Bloom>> insert(
    _is.DatabaseSession session,
    List<Bloom> rows, {
    _is.Transaction? transaction,
    bool ignoreConflicts = false,
    bool noReturn = false,
  }) async {
    return session.db.insert<Bloom>(
      rows,
      transaction: transaction,
      ignoreConflicts: ignoreConflicts,
      noReturn: noReturn,
    );
  }

  /// Inserts a single [Bloom] and returns the inserted row.
  ///
  /// The returned [Bloom] will have its `id` field set.
  Future<Bloom> insertRow(
    _is.DatabaseSession session,
    Bloom row, {
    _is.Transaction? transaction,
  }) async {
    return session.db.insertRow<Bloom>(
      row,
      transaction: transaction,
    );
  }

  /// Upserts all [Bloom]s in the list and returns the resulting rows.
  ///
  /// If a row conflicts on the given [conflictColumns], the existing row is
  /// updated with the new values. Otherwise, a new row is inserted.
  ///
  /// If [updateColumns] is provided, only those columns will be updated on
  /// conflict. If null, all non-conflict, non-id columns are updated.
  ///
  /// If [updateWhere] is provided, the update only applies to rows matching the
  /// given expression. Conflicting rows that don't match are skipped and not
  /// returned, so the resulting list may be shorter than [rows].
  ///
  /// The returned [Bloom]s will have their `id` fields set.
  ///
  /// This is an atomic operation, meaning that if one of the rows fails,
  /// none of the rows will be affected.
  ///
  /// If [noReturn] is set to `true`, the resulting rows are not read back from
  /// the database and an empty list is returned. This avoids the overhead of
  /// transferring and deserializing the rows when the result is not needed.
  Future<List<Bloom>> upsert(
    _is.DatabaseSession session,
    List<Bloom> rows, {
    required _is.ColumnSelections<BloomTable> conflictColumns,
    _is.ColumnSelections<BloomTable>? updateColumns,
    _is.WhereExpressionBuilder<BloomTable>? updateWhere,
    _is.Transaction? transaction,
    bool noReturn = false,
  }) async {
    return session.db.upsert<Bloom>(
      rows,
      conflictColumns: conflictColumns(Bloom.t),
      updateColumns: updateColumns?.call(Bloom.t),
      updateWhere: updateWhere?.call(Bloom.t),
      transaction: transaction,
      noReturn: noReturn,
    );
  }

  /// Upserts a single [Bloom] and returns the resulting row.
  ///
  /// If the row conflicts on the given [conflictColumns], the existing row is
  /// updated. Otherwise, a new row is inserted.
  ///
  /// If [updateColumns] is provided, only those columns will be updated on
  /// conflict. If null, all non-conflict, non-id columns are updated.
  ///
  /// If [updateWhere] is provided, the update only applies when the existing
  /// row matches the expression. Returns `null` if no row was affected — for
  /// example when [updateWhere] does not match the conflicting row.
  ///
  /// The returned [Bloom] will have its `id` field set.
  Future<Bloom?> upsertRow(
    _is.DatabaseSession session,
    Bloom row, {
    required _is.ColumnSelections<BloomTable> conflictColumns,
    _is.ColumnSelections<BloomTable>? updateColumns,
    _is.WhereExpressionBuilder<BloomTable>? updateWhere,
    _is.Transaction? transaction,
  }) async {
    return session.db.upsertRow<Bloom>(
      row,
      conflictColumns: conflictColumns(Bloom.t),
      updateColumns: updateColumns?.call(Bloom.t),
      updateWhere: updateWhere?.call(Bloom.t),
      transaction: transaction,
    );
  }

  /// Updates all [Bloom]s in the list and returns the updated rows. If
  /// [columns] is provided, only those columns will be updated. Defaults to
  /// all columns.
  /// This is an atomic operation, meaning that if one of the rows fails to
  /// update, none of the rows will be updated.
  ///
  /// If [noReturn] is set to `true`, the updated rows are not read back from
  /// the database and an empty list is returned. This avoids the overhead of
  /// transferring and deserializing the rows when the result is not needed.
  Future<List<Bloom>> update(
    _is.DatabaseSession session,
    List<Bloom> rows, {
    _is.ColumnSelections<BloomTable>? columns,
    _is.Transaction? transaction,
    bool noReturn = false,
  }) async {
    return session.db.update<Bloom>(
      rows,
      columns: columns?.call(Bloom.t),
      transaction: transaction,
      noReturn: noReturn,
    );
  }

  /// Updates a single [Bloom]. The row needs to have its id set.
  /// Optionally, a list of [columns] can be provided to only update those
  /// columns. Defaults to all columns.
  Future<Bloom> updateRow(
    _is.DatabaseSession session,
    Bloom row, {
    _is.ColumnSelections<BloomTable>? columns,
    _is.Transaction? transaction,
  }) async {
    return session.db.updateRow<Bloom>(
      row,
      columns: columns?.call(Bloom.t),
      transaction: transaction,
    );
  }

  /// Updates a single [Bloom] by its [id] with the specified [columnValues].
  /// Returns the updated row or null if no row with the given id exists.
  Future<Bloom?> updateById(
    _is.DatabaseSession session,
    int id, {
    required _is.ColumnValueListBuilder<BloomUpdateTable> columnValues,
    _is.Transaction? transaction,
  }) async {
    return session.db.updateById<Bloom>(
      id,
      columnValues: columnValues(Bloom.t.updateTable),
      transaction: transaction,
    );
  }

  /// Updates all [Bloom]s matching the [where] expression with the specified [columnValues].
  /// Returns the list of updated rows.
  ///
  /// If [noReturn] is set to `true`, the updated rows are not read back from
  /// the database and an empty list is returned. This avoids the overhead of
  /// transferring and deserializing the rows when the result is not needed.
  Future<List<Bloom>> updateWhere(
    _is.DatabaseSession session, {
    required _is.ColumnValueListBuilder<BloomUpdateTable> columnValues,
    required _is.WhereExpressionBuilder<BloomTable> where,
    int? limit,
    int? offset,
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    _is.Transaction? transaction,
    bool noReturn = false,
  }) async {
    return session.db.updateWhere<Bloom>(
      columnValues: columnValues(Bloom.t.updateTable),
      where: where(Bloom.t),
      limit: limit,
      offset: offset,
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      transaction: transaction,
      noReturn: noReturn,
    );
  }

  /// Deletes all [Bloom]s in the list and returns the deleted rows.
  ///
  /// To specify the order of the returned rows use [orderBy] or [orderByList]
  /// when sorting by multiple columns.
  ///
  /// This is an atomic operation, meaning that if one of the rows fail to
  /// be deleted, none of the rows will be deleted.
  ///
  /// If [noReturn] is set to `true`, the deleted rows are not read back from
  /// the database and an empty list is returned. This avoids the overhead of
  /// transferring and deserializing the rows when the result is not needed.
  Future<List<Bloom>> delete(
    _is.DatabaseSession session,
    List<Bloom> rows, {
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    _is.Transaction? transaction,
    bool noReturn = false,
  }) async {
    return session.db.delete<Bloom>(
      rows,
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      transaction: transaction,
      noReturn: noReturn,
    );
  }

  /// Deletes a single [Bloom].
  Future<Bloom> deleteRow(
    _is.DatabaseSession session,
    Bloom row, {
    _is.Transaction? transaction,
  }) async {
    return session.db.deleteRow<Bloom>(
      row,
      transaction: transaction,
    );
  }

  /// Deletes all rows matching the [where] expression.
  ///
  /// To specify the order of the returned rows use [orderBy] or [orderByList]
  /// when sorting by multiple columns.
  ///
  /// If [noReturn] is set to `true`, the deleted rows are not read back from
  /// the database and an empty list is returned. This avoids the overhead of
  /// transferring and deserializing the rows when the result is not needed.
  Future<List<Bloom>> deleteWhere(
    _is.DatabaseSession session, {
    required _is.WhereExpressionBuilder<BloomTable> where,
    _is.OrderByBuilder<BloomTable>? orderBy,
    _is.OrderByListBuilder<BloomTable>? orderByList,
    _is.Transaction? transaction,
    bool noReturn = false,
  }) async {
    return session.db.deleteWhere<Bloom>(
      where: where(Bloom.t),
      orderBy: orderBy?.call(Bloom.t),
      orderByList: orderByList?.call(Bloom.t),
      transaction: transaction,
      noReturn: noReturn,
    );
  }

  /// Counts the number of rows matching the [where] expression. If omitted,
  /// will return the count of all rows in the table.
  Future<int> count(
    _is.DatabaseSession session, {
    _is.WhereExpressionBuilder<BloomTable>? where,
    int? limit,
    _is.Transaction? transaction,
  }) async {
    return session.db.count<Bloom>(
      where: where?.call(Bloom.t),
      limit: limit,
      transaction: transaction,
    );
  }

  /// Acquires row-level locks on [Bloom] rows matching the [where] expression.
  Future<void> lockRows(
    _is.DatabaseSession session, {
    required _is.WhereExpressionBuilder<BloomTable> where,
    required _is.LockMode lockMode,
    required _is.Transaction transaction,
    _is.LockBehavior lockBehavior = _is.LockBehavior.wait,
  }) async {
    return session.db.lockRows<Bloom>(
      where: where(Bloom.t),
      lockMode: lockMode,
      lockBehavior: lockBehavior,
      transaction: transaction,
    );
  }
}
